import { createClient } from "npm:@supabase/supabase-js@2";
import { verifyTelegramInitData } from "../_shared/telegram.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const ALLOWED = new Set([
  "screen_transition", "menu_open", "modal_open", "pointer_activity",
  "ui_activity_burst", "devtools_shortcut", "ad_created", "ad_updated",
  "crystal_balance_jump", "server_rejection"
]);
const ALLOWED_SCREENS = new Set(["screen-main","screen-create","screen-myads","screen-crystals","screen-admin","screen-settings","screen-rules","screen-blocked","screen-review-ads"]);
const ALLOWED_ACTIONS = new Set(["saveAd","updateAd","updatePending"]);

function safeData(type: string, value: unknown): Record<string, unknown> {
  const data = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
  if (type === "screen_transition") {
    const from = String(data.from || ""), to = String(data.to || "");
    return { from: ALLOWED_SCREENS.has(from) ? from : "other", to: ALLOWED_SCREENS.has(to) ? to : "other" };
  }
  if (type === "crystal_balance_jump") {
    const before = Number(data.before);
    const after = Number(data.after);
    const delta = Number(data.delta);
    return Number.isSafeInteger(before) && before >= 0 &&
      Number.isSafeInteger(after) && after >= 0 &&
      Number.isSafeInteger(delta) && delta >= 0 && delta === after - before &&
      after <= Number.MAX_SAFE_INTEGER ? { before, after, delta } : {};
  }
  if (type === "server_rejection") {
    const action = String(data.action || "");
    return { action: ALLOWED_ACTIONS.has(action) ? action : "other" };
  }
  if (type === "menu_open") {
    const menu = String(data.menu || "");
    const allowed = new Set(["create","myads","crystals","admin","settings","rules"]);
    return { menu: allowed.has(menu) ? menu : "other" };
  }
  return {};
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  try {
    const body = await req.json();
    if (body.consentVersion !== "2026-12-05-v2") {
      return Response.json({ error: "Updated privacy consent is required" }, { status: 403, headers: corsHeaders });
    }
    const { telegramId } = await verifyTelegramInitData(String(body.initData || ""), Deno.env.get("TELEGRAM_BOT_TOKEN") || "");
    const incoming = Array.isArray(body.events) ? body.events.slice(0, 20) : [];
    if (!incoming.length) return Response.json({ ok: true, stored: 0 }, { headers: corsHeaders });
    const now = Date.now();
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { count: recentCount, error: countError } = await supabase.from("security_event_log")
      .select("id", { count: "exact", head: true })
      .eq("telegram_id", telegramId)
      .gte("occurred_at", new Date(now - 3600000).toISOString());
    if (countError) throw countError;
    if ((recentCount || 0) >= 500) {
      return Response.json({ error: "Telemetry rate limit reached" }, { status: 429, headers: corsHeaders });
    }
    const rows = incoming.flatMap((event: Record<string, unknown>) => {
      const type = String(event?.type || "");
      if (!ALLOWED.has(type)) return [];
      const count = Number(event?.count ?? 1);
      if (!Number.isSafeInteger(count) || count < 1 || count > 10000) return [];
      const supplied = Date.parse(String(event?.at || ""));
      const occurredAt = Number.isFinite(supplied) && Math.abs(now - supplied) <= 120000 ? new Date(supplied) : new Date(now);
      return [{
        telegram_id: telegramId,
        event_type: type,
        event_count: count,
        event_data: safeData(type, event?.data),
        occurred_at: occurredAt.toISOString(),
        expires_at: new Date(now + 30 * 86400000).toISOString(),
        consent_version: "2026-12-05-v2"
      }];
    });
    if (rows.length) {
      const { error } = await supabase.from("security_event_log").insert(rows);
      if (error) throw error;
    }
    return Response.json({ ok: true, stored: rows.length }, { headers: corsHeaders });
  } catch (error) {
    console.error("record-security-events:", error);
    return Response.json({ error: "Unable to record security events" }, { status: 401, headers: corsHeaders });
  }
});
