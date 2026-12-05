import { createClient } from "npm:@supabase/supabase-js@2";
import { verifyTelegramInitData } from "../_shared/telegram.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });

  try {
    const body = await req.json();
    const { telegramId } = await verifyTelegramInitData(
      String(body.initData || ""),
      Deno.env.get("TELEGRAM_BOT_TOKEN") || ""
    );
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Keep the same server-side allowlist as the existing IP-history search.
    const { data: admin, error: adminError } = await supabase.from("ip_history_admins")
      .select("telegram_id")
      .eq("telegram_id", telegramId)
      .eq("active", true)
      .maybeSingle();
    if (adminError) throw adminError;
    if (!admin) return Response.json({ error: "Forbidden" }, { status: 403, headers: corsHeaders });

    const records: Array<{ telegram_id: string; ip_fingerprint: string; observed_at: string }> = [];
    const pageSize = 1000;
    for (let from = 0; ; from += pageSize) {
      const { data: page, error } = await supabase.from("user_ip_history")
        .select("telegram_id, ip_fingerprint, observed_at")
        .gt("expires_at", new Date().toISOString())
        .order("observed_at", { ascending: false })
        .range(from, from + pageSize - 1);
      if (error) throw error;
      records.push(...(page || []));
      if (!page || page.length < pageSize) break;
    }

    const groups = new Map<string, Map<string, number>>();
    for (const record of records) {
      if (!record.telegram_id || !record.ip_fingerprint) continue;
      let accounts = groups.get(record.ip_fingerprint);
      if (!accounts) {
        accounts = new Map<string, number>();
        groups.set(record.ip_fingerprint, accounts);
      }
      accounts.set(record.telegram_id, (accounts.get(record.telegram_id) || 0) + 1);
    }

    const results: Array<{ telegramId: string; ipHash: string; sharedAccounts: number; suspicion: string; reasons: string[] }> = [];
    for (const [fingerprint, accounts] of groups) {
      const count = accounts.size;
      if (count < 2) continue;
      const level = count >= 6 ? "Высокая" : count >= 4 ? "Повышенная" : "Средняя";
      for (const id of accounts.keys()) {
        results.push({
          telegramId: id,
          ipHash: fingerprint.slice(0, 16),
          sharedAccounts: count,
          suspicion: level + ": общий IP у " + count + " аккаунтов",
          reasons: [
            "Один и тот же IP-хеш зафиксирован у " + count + " разных Telegram-аккаунтов.",
            "Совпадение IP может объясняться общей сетью, мобильным оператором или VPN и само по себе не подтверждает нарушение."
          ]
        });
      }
    }

    results.sort((a, b) => b.sharedAccounts - a.sharedAccounts || a.telegramId.localeCompare(b.telegramId));
    await supabase.from("ip_history_admin_audit").insert({
      admin_telegram_id: telegramId,
      action: "list_suspicious_users"
    });

    return Response.json({ results, total: results.length }, { headers: corsHeaders });
  } catch (error) {
    console.error("list-suspicious-users:", error);
    return Response.json({ error: "Could not load suspicious IP matches" }, { status: 401, headers: corsHeaders });
  }
});
