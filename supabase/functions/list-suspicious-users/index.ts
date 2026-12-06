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

    const results: Array<{ telegramId: string; ipHash: string; sharedAccounts: number; suspicion: string; reasons: string[]; recentEvents?: string[] }> = [];
    const resultById = new Map<string, { telegramId: string; ipHash: string; sharedAccounts: number; suspicion: string; reasons: string[]; sharedIpOccurrences: number; recentEvents?: string[] }>();
    for (const [fingerprint, accounts] of groups) {
      const count = accounts.size;
      if (count < 2) continue;
      const level = count >= 6 ? "Высокая" : count >= 4 ? "Повышенная" : "Средняя";
      for (const id of accounts.keys()) {
        const item = {
          telegramId: id,
          ipHash: fingerprint.slice(0, 16),
          sharedAccounts: count,
          suspicion: level + ": общий IP у " + count + " аккаунтов",
          reasons: [
            "Один и тот же IP-хеш зафиксирован у " + count + " разных Telegram-аккаунтов.",
            "Совпадение IP может объясняться общей сетью, мобильным оператором или VPN и само по себе не подтверждает нарушение."
          ],
          sharedIpOccurrences: 1
        };
        if (resultById.has(id)) {
          const existing = resultById.get(id)!;
          existing.sharedIpOccurrences += 1;
          existing.sharedAccounts = Math.max(existing.sharedAccounts, count);
        } else resultById.set(id, item);
      }
    }

    // Technical signals are deliberately treated as leads for manual review, never as proof.
    let telemetryAvailable = true;
    try {
      const since = new Date(Date.now() - 30 * 86400000).toISOString();
      const { data: events, error: telemetryError } = await supabase.from("security_event_log")
        .select("telegram_id,event_type,event_count,event_data,occurred_at")
        .gt("expires_at", new Date().toISOString())
        .gte("occurred_at", since)
        .order("occurred_at", { ascending: false })
        .limit(20000);
      if (telemetryError) throw telemetryError;
      const byUser = new Map<string, Array<{ type: string; count: number; data: Record<string, unknown>; at: number }>>();
      for (const event of events || []) {
        const id = String(event.telegram_id || "");
        if (!id) continue;
        const list = byUser.get(id) || [];
        list.push({
          type: String(event.event_type || ""),
          count: Number(event.event_count || 1),
          data: event.event_data && typeof event.event_data === "object" ? event.event_data as Record<string, unknown> : {},
          at: Date.parse(String(event.occurred_at || ""))
        });
        byUser.set(id, list);
      }

      const analysisWindowMs = 30 * 60000;
      const analysisSince = Date.now() - analysisWindowMs;
      for (const [id, allEvents] of byUser) {
        const recent = allEvents.filter(event => Number.isFinite(event.at) && event.at >= analysisSince);
        const count = (type: string) => recent.filter(event => event.type === type).reduce((sum, event) => sum + event.count, 0);
        const reasons: string[] = [];
        const typeLabels: Record<string, string> = {
          screen_transition: "Переходы между экранами",
          menu_open: "Открытия меню",
          modal_open: "Открытия окон",
          pointer_activity: "Счётчики движения указателя",
          ui_activity_burst: "Быстрые нажатия",
          devtools_shortcut: "Ctrl+Shift+I",
          ad_created: "Создание рекламы",
          ad_updated: "Редактирование рекламы",
          crystal_balance_jump: "Скачки баланса кристаллов",
          server_rejection: "Отклонённые запросы"
        };
        const eventTotals = new Map<string, number>();
        for (const event of recent) {
          eventTotals.set(event.type, (eventTotals.get(event.type) || 0) + event.count);
        }
        const eventSummary = Array.from(eventTotals.entries())
          .sort((a, b) => b[1] - a[1])
          .map(([type, total]) => (typeLabels[type] || type) + ": " + total);
        const recentEvents = eventSummary.length ? eventSummary : ["Нет зарегистрированных событий"];
        const lastActivityAt = recent.reduce((latest, event) => Math.max(latest, event.at), 0);
        if (lastActivityAt) recentEvents.push("Последнее событие: " + new Date(lastActivityAt).toLocaleString("ru-RU"));
        const pointerCount = count("pointer_activity");
        if (pointerCount >= 500) reasons.push("За 30 минут зарегистрировано много перемещений указателя (" + pointerCount + " событий-счётчиков); координаты не записывались. Это слабый сигнал и не доказывает автоматизацию.");
        const activityCount = count("ui_activity_burst");
        if (activityCount >= 45) reasons.push("За 10 минут зафиксировано " + activityCount + " быстрых нажатий; возможны быстрое ручное использование или автоматизация.");
        const transitions = count("screen_transition");
        if (transitions >= 10) reasons.push("За 10 минут зарегистрировано " + transitions + " переходов между экранами.");
        const menus = count("menu_open");
        if (menus >= 10) reasons.push("За 10 минут зарегистрировано " + menus + " открытий пунктов меню.");
        const modals = count("modal_open");
        if (modals >= 10) reasons.push("За 10 минут зарегистрировано " + modals + " открытий окон и диалогов.");
        if (recent.some(event => event.type === "devtools_shortcut")) reasons.push("Приложение получило Ctrl+Shift+I при фокусе страницы. Это не подтверждает, что инструменты разработчика действительно открылись.");
        const ads = count("ad_created");
        if (ads >= 3) reasons.push("За 10 минут приложение зарегистрировало " + ads + " успешных созданий рекламы; проверьте историю рекламы и серверные ограничения.");
        const rejections = count("server_rejection");
        if (rejections >= 2) reasons.push("За 10 минут сервер отклонил " + rejections + " запросов сохранения рекламы; это также может быть следствием обычных ошибок или ограничений.");
        for (const event of recent.filter(item => item.type === "crystal_balance_jump")) {
          const delta = Number(event.data.delta || 0);
          if (delta >= 10000) {
            const before = Number(event.data.before);
            const after = Number(event.data.after);
            reasons.push("Скачок баланса кристаллов: " + (Number.isFinite(before) ? before.toLocaleString("ru-RU") : "?") + " → " + (Number.isFinite(after) ? after.toLocaleString("ru-RU") : "?") + " (+" + delta.toLocaleString("ru-RU") + "). Проверьте серверную историю начислений и покупок.");
          }
        }
        const existing = resultById.get(id);
        if (existing) {
          existing.recentEvents = recentEvents;
          existing.reasons.push(...reasons);
          existing.suspicion += "; есть технические сигналы для проверки";
        } else {
          resultById.set(id, {
            telegramId: id,
            ipHash: "",
            sharedAccounts: 0,
            suspicion: "Технические сигналы — требуется ручная проверка",
            reasons,
            recentEvents,
            sharedIpOccurrences: 0
          });
        }
      }
    } catch (telemetryError) {
      telemetryAvailable = false;
      console.warn("Security telemetry table is unavailable; returning IP matches only:", telemetryError);
    }

    // Deduplicate reasons by meaning. Shared-IP explanations are represented once,
    // with a recurrence count based on distinct shared-IP groups, not repeated text.
    for (const item of resultById.values()) {
      const output: string[] = [];
      const exactCounts = new Map<string, number>();
      let sharedIpReason = "";
      let technicalHeaderAdded = false;
      for (const rawReason of item.reasons) {
        const reason = String(rawReason || "").trim();
        if (!reason) continue;
        const sharedMatch = reason.match(/^Один и тот же IP-хеш зафиксирован у (\d+) разных Telegram-аккаунтов\.$/);
        if (sharedMatch) {
          const n = Number(sharedMatch[1]);
          const previous = sharedIpReason.match(/у (\d+) разных Telegram-аккаунтов/);
          if (!previous || n > Number(previous[1])) sharedIpReason = reason;
          continue;
        }
        if (reason === "Совпадение IP может объясняться общей сетью, мобильным оператором или VPN и само по себе не подтверждает нарушение.") {
          if (!exactCounts.has(reason)) exactCounts.set(reason, 1);
          continue;
        }
        if (reason === "Технические события за последние 10 минут:") {
          if (!technicalHeaderAdded) {
            output.push(reason);
            technicalHeaderAdded = true;
          }
          continue;
        }
        exactCounts.set(reason, (exactCounts.get(reason) || 0) + 1);
      }
      if (sharedIpReason) {
        output.unshift(sharedIpReason);
        if (item.sharedIpOccurrences > 1) output.splice(1, 0, "Рецидив x" + item.sharedIpOccurrences);
        output.splice(item.sharedIpOccurrences > 1 ? 2 : 1, 0,
          "Совпадение IP может объясняться общей сетью, мобильным оператором или VPN и само по себе не подтверждает нарушение.");
      }
      for (const [reason, count] of exactCounts) {
        if (reason.startsWith("Совпадение IP может объясняться")) {
          if (!sharedIpReason) output.push(reason);
          continue;
        }
        output.push(count > 1 ? reason + "\nРецидив x" + count : reason);
      }
      item.reasons = output;
      results.push(item);
    }
    results.sort((a, b) => b.sharedAccounts - a.sharedAccounts || a.telegramId.localeCompare(b.telegramId));
    await supabase.from("ip_history_admin_audit").insert({
      admin_telegram_id: telegramId,
      action: "list_suspicious_users"
    });

    return Response.json({ results, total: results.length, telemetryAvailable }, { headers: corsHeaders });
  } catch (error) {
    console.error("list-suspicious-users:", error);
    return Response.json({ error: "Could not load suspicious IP matches" }, { status: 401, headers: corsHeaders });
  }
});
