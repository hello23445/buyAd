(() => {
  "use strict";
  const NOTICE_VERSION = "2026-12-05-v2";
  const CONSENT_KEY = "buyAdIpHistoryConsent";
  const config = () => window.BUYAD_SUPABASE_CONFIG || {};
  const tg = window.Telegram?.WebApp;
  const tx = (ru, en) => (localStorage.getItem("lang") || "ru") === "ru" ? ru : en;

  const endpoint = name => String(config().url || "").replace(/\/$/, "") + "/functions/v1/" + name;
  const ready = (requireEnabled = true) => (!requireEnabled || config().enabled === true) && /^https:\/\//.test(config().url || "") && !!config().anonKey && !!tg?.initData;

  async function callFunction(name, payload, requireEnabled = true) {
    if (!ready(requireEnabled)) throw new Error(tx("Supabase ещё не настроен.", "Supabase is not configured yet."));
    const response = await fetch(endpoint(name), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": config().anonKey,
        "Authorization": "Bearer " + config().anonKey
      },
      body: JSON.stringify({ ...payload, initData: tg.initData })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || tx("Ошибка Supabase: ", "Supabase error: ") + response.status);
    return data;
  }

  function consentAccessAllowed() {
    const blockedScreen = document.getElementById("screen-blocked");
    const mainScreen = document.getElementById("screen-main");
    return window.__buyAdConsentAccessAllowed === true &&
      document.visibilityState === "visible" &&
      (!blockedScreen || blockedScreen.hidden) &&
      !!mainScreen && !mainScreen.hidden;
  }

  function cancelActiveConsent() {
    const overlay = document.querySelector(".ip-consent-overlay");
    if (overlay && typeof overlay.__cancelConsent === "function") overlay.__cancelConsent();
  }

  function requestConsent() {
    if (!consentAccessAllowed()) return Promise.resolve(false);
    const saved = localStorage.getItem(CONSENT_KEY);
    if (saved === NOTICE_VERSION) return Promise.resolve(true);
    if (saved === "declined:" + NOTICE_VERSION) return Promise.resolve(false);

    return new Promise(resolve => {
      const overlay = document.createElement("div");
      overlay.className = "ip-consent-overlay";
      const theme = tg?.themeParams || {};
      overlay.style.cssText = "position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;padding-top:max(16px,env(safe-area-inset-top));padding-bottom:max(16px,env(safe-area-inset-bottom));background:rgba(0,0,0,.62);backdrop-filter:blur(5px);";
      const modal = document.createElement("section");
      modal.className = "card ip-consent-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "ip-consent-title");
      modal.style.cssText = "box-sizing:border-box;width:min(440px,100%);max-height:calc(100dvh - 32px);overflow:auto;padding:clamp(20px,5vw,28px);border-radius:22px;background:var(--tg-theme-bg-color," + (theme.bg_color || "var(--bg-color,#fff)") + ");color:var(--tg-theme-text-color," + (theme.text_color || "var(--text-color,#111)") + ");border:1px solid var(--tg-theme-section-separator-color,rgba(127,127,127,.18));box-shadow:0 18px 60px rgba(0,0,0,.28);";
      const title = document.createElement("h2");
      title.id = "ip-consent-title";
      title.style.cssText = "margin:0 0 16px;font-size:clamp(22px,5vw,28px);line-height:1.2;font-weight:750;letter-spacing:-.02em;";
      const lang = localStorage.getItem("lang") || "ru";
      const translations = typeof i18n !== "undefined" ? i18n[lang] || i18n.ru : {};
      title.textContent = translations.ipHistoryConsentTitle || (lang === "ru" ? "Внимание!" : "Attention!");
      const telegramId = String(tg?.initDataUnsafe?.user?.id || "—");
      const message = document.createElement("p");
      message.style.cssText = "margin:0;line-height:1.55;font-size:clamp(16px,4vw,18px);white-space:normal;overflow-wrap:anywhere;color:var(--tg-theme-text-color," + (theme.text_color || "inherit") + ");";
      const messageTemplate = translations.ipHistoryConsentMessage || (lang === "ru" ? "Создавая рекламу, вы даёте согласие на использование вашего Telegram ID ({telegramId})." : "By creating an advertisement, you consent to the use of your Telegram ID ({telegramId}).");
      message.textContent = messageTemplate.replaceAll("{telegramId}", telegramId);
      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:24px;";
      const decline = document.createElement("button");
      decline.type = "button";
      decline.className = "btn btn--ghost";
      decline.textContent = translations.ipHistoryConsentDecline || (lang === "ru" ? "Отказаться" : "Decline");
      const accept = document.createElement("button");
      accept.type = "button";
      accept.className = "btn btn--primary";
      accept.textContent = translations.ipHistoryConsentAccept || (lang === "ru" ? "Согласен" : "I agree");
      for (const button of [decline, accept]) button.style.cssText = "min-height:48px;min-width:112px;padding:12px 18px;border-radius:14px;font:inherit;font-weight:600;cursor:pointer;";
      let settled = false;
      const finish = accepted => {
        if (settled) return;
        settled = true;
        if (consentAccessAllowed()) {
          localStorage.setItem(CONSENT_KEY, accepted ? NOTICE_VERSION : "declined:" + NOTICE_VERSION);
        }
        overlay.remove();
        if (accepted) window.dispatchEvent(new Event("buyad:consent-updated"));
        resolve(accepted && consentAccessAllowed());
      };
      overlay.__cancelConsent = () => {
        if (settled) return;
        settled = true;
        overlay.remove();
        resolve(false);
      };
      accept.addEventListener("click", () => finish(true));
      decline.addEventListener("click", () => finish(false));
      overlay.addEventListener("click", event => { if (event.target === overlay) finish(false); });
      modal.addEventListener("keydown", event => { if (event.key === "Escape") finish(false); });
      actions.append(decline, accept);
      modal.append(title, message, actions);
      overlay.appendChild(modal);
      document.body.appendChild(overlay);
      accept.focus();
    });
  }

  let recordInFlight = false;
  async function record() {
    if (recordInFlight || !consentAccessAllowed() || !ready()) return;
    recordInFlight = true;
    try {
      if (!(await requestConsent()) || !consentAccessAllowed()) return;
      await callFunction("record-ip-history", { consentVersion: NOTICE_VERSION, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC" });
    } catch (error) {
      console.warn("IP history was not recorded:", error);
    } finally {
      recordInFlight = false;
    }
  }

  function showSearchScreen() {
    const screen = document.getElementById("screen-ip-history-search");
    document.querySelectorAll(".screen").forEach(item => item.hidden = true);
    if (screen) screen.hidden = false;
    if (tg?.BackButton) tg.BackButton.show();
  }

  function showAccountDetails(row) {
    const lang = localStorage.getItem("lang") || "ru";
    const ru = lang === "ru";
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay ip-account-modal-overlay";
    const modal = document.createElement("section");
    modal.className = "modal ip-account-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    const head = document.createElement("div");
    head.className = "modal__head";
    const title = document.createElement("h2");
    title.className = "modal__title";
    title.textContent = ru ? "Информация об аккаунте" : "Account information";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "icon-btn";
    close.textContent = "×";
    close.setAttribute("aria-label", ru ? "Закрыть" : "Close");
    const body = document.createElement("div");
    body.className = "modal__body";
    const fields = [
      [ru ? "Количество событий" : "Number of events", String(row.events ?? "—")],
      [ru ? "Первое появление" : "First seen", row.firstSeen ? new Date(row.firstSeen).toLocaleString() : "—"],
      [ru ? "Последнее появление" : "Last seen", row.lastSeen ? new Date(row.lastSeen).toLocaleString() : "—"]
    ];
    const idLine=document.createElement("p");
    const idLabel=document.createElement("strong"); idLabel.textContent="Telegram ID: ";
    const idValue=document.createElement("code"); idValue.textContent=String(row.telegramId ?? "—");
    const copyId=document.createElement("button"); copyId.type="button"; copyId.className="btn btn--ghost"; copyId.textContent=ru?"Копировать":"Copy";
    copyId.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(String(row.telegramId ?? ""));copyId.textContent=ru?"Скопировано":"Copied";}catch(_){copyId.textContent=ru?"Не удалось":"Failed";}});
    idLine.append(idLabel,idValue,copyId); body.appendChild(idLine);
    const tz=Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    for (const [label, value] of fields) {
      const item = document.createElement("p");
      const strong = document.createElement("strong"); strong.textContent = label + ": ";
      item.append(strong, document.createTextNode(value + ((label.includes("появление")||label==="First seen"||label==="Last seen") ? " ("+tz+")" : "")));
      body.appendChild(item);
    }
    const eventsHint=document.createElement("p"); eventsHint.className="field__hint";
    eventsHint.textContent=ru?"Количество событий — сколько раз сервер зафиксировал входы этого Telegram-аккаунта в истории IP. Это не число устройств и не число разных IP.":"Events count is the number of recorded entries for this Telegram account in IP history; it is not a device or distinct-IP count.";
    body.appendChild(eventsHint);
    const note = document.createElement("p");
    note.className = "field__hint";
    note.textContent = ru
      ? "Доступны только сведения, сохранённые в истории IP. Данные localStorage другого устройства и секретные токены удалённо недоступны."
      : "Only information stored in IP history is available. Another device's localStorage and secret tokens cannot be accessed remotely.";
    body.appendChild(note);
    const closeModal = () => overlay.remove();
    close.addEventListener("click", closeModal);
    overlay.addEventListener("click", event => { if (event.target === overlay) closeModal(); });
    head.append(title, close);
    modal.append(head, body);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    close.focus();
  }

  async function search() {
    const input = document.getElementById("ip-history-search-input");
    const status = document.getElementById("ip-history-search-status");
    const results = document.getElementById("ip-history-search-results");
    const button = document.getElementById("ip-history-search-submit");
    if (!input || !status || !results || !button) return;
    const lang = localStorage.getItem("lang") || "ru";
    const ip = input.value.trim();
    if (!ip) { status.textContent = tx("Введите IP-адрес.", "Enter an IP address."); return; }
    status.textContent = tx("Поиск…", "Searching…");
    results.replaceChildren();
    button.disabled = true;
    try {
      const data = await callFunction("search-users-by-ip", { ip });
      const rows = Array.isArray(data.results) ? data.results : [];
      status.textContent = rows.length ? tx("Найдено аккаунтов: ", "Accounts found: ") + rows.length : tx("Совпадений не найдено.", "No matches found.");
      for (const row of rows) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "card ip-history-account-card";
        card.style.cssText = "display:block;width:100%;text-align:left;cursor:pointer;margin:8px 0";
        const id = document.createElement("strong");
        id.textContent = "Telegram ID: " + row.telegramId;
        const details = document.createElement("div");
        details.className = "field__hint";
        details.textContent = tx("Событий: ", "Events: ") + row.events + tx(" · Первое: ", " · First: ") + new Date(row.firstSeen).toLocaleString() + tx("\nПоследнее: ", "\nLast: ") + new Date(row.lastSeen).toLocaleString();
        details.style.whiteSpace = "pre-line";
        const hint = document.createElement("div");
        hint.className = "field__hint";
        hint.textContent = lang === "ru" ? "Нажмите, чтобы открыть сведения об аккаунте" : "Tap to view account details";
        card.append(id, details, hint);
        card.addEventListener("click", () => showAccountDetails(row));
        results.appendChild(card);
      }
    } catch (error) {
      status.textContent = (typeof buyAdUiTranslate === 'function' ? buyAdUiTranslate(error.message) : error.message) || tx("Не удалось выполнить поиск.", "Search failed.");
    } finally {
      button.disabled = false;
    }
  }


  async function diagnoseHeaders() {
    const button = document.getElementById("ip-history-diagnose-submit");
    const status = document.getElementById("ip-history-diagnose-status");
    if (!button || !status) return;
    button.disabled = true;
    status.textContent = tx("Проверка заголовков…", "Checking headers…");
    try {
      // This endpoint is read-only with respect to IP history and works while collection is disabled.
      const data = await callFunction("diagnose-ip-headers", {}, false);
      const h = data.headers || {};
      const yesNo = value => value ? tx("Да", "Yes") : tx("Нет", "No");
      status.textContent = [
        tx("Авторизация: ", "Authorization: ") + (data.authorized ? tx("успешна", "successful") : tx("не подтверждена", "not verified")),
        "CF-Connecting-IP: " + yesNo(h.cfConnectingIpPresent) + (h.cfConnectingIpPresent ? " (" + tx("корректный IP: ", "valid IP: ") + yesNo(h.cfConnectingIpIsValidIp) + ")" : ""),
        "X-Real-IP: " + yesNo(h.xRealIpPresent) + (h.xRealIpPresent ? " (" + tx("корректный IP: ", "valid IP: ") + yesNo(h.xRealIpIsValidIp) + ")" : ""),
        "X-Forwarded-For: " + yesNo(h.xForwardedForPresent) + " (" + tx("записей: ", "entries: ") + Number(h.xForwardedForEntryCount || 0) + ")",
        tx("XFF первая запись корректна: ", "XFF first entry is valid: ") + yesNo(h.xForwardedForFirstIsValidIp),
        tx("XFF последняя запись корректна: ", "XFF last entry is valid: ") + yesNo(h.xForwardedForLastIsValidIp),
        tx("CF совпадает с XFF первой: ", "CF matches first XFF entry: ") + yesNo(h.cfEqualsXForwardedForFirst),
        tx("CF совпадает с XFF последней: ", "CF matches last XFF entry: ") + yesNo(h.cfEqualsXForwardedForLast),
        tx("CF совпадает с X-Real-IP: ", "CF matches X-Real-IP: ") + yesNo(h.cfEqualsXRealIp),
        "",
        data.note || tx("Значения IP не отображаются и не сохраняются.", "IP values are not displayed or stored.")
      ].join(String.fromCharCode(10));
    } catch (error) {
      status.textContent = (typeof buyAdUiTranslate === 'function' ? buyAdUiTranslate(error.message) : error.message) || tx("Не удалось выполнить диагностику.", "Diagnostics failed.");
    } finally {
      button.disabled = false;
    }
  }

  function install() {
    const searchButton = document.getElementById("admin-search-ip-history");
    const backButton = document.getElementById("back-from-ip-history-search");
    const submitButton = document.getElementById("ip-history-search-submit");
    const diagnoseMenuButton = document.getElementById("admin-diagnose-ip-headers");
    const diagnoseButton = document.getElementById("ip-history-diagnose-submit");
    const diagnoseCard = document.getElementById("ip-history-diagnose-card");
    const baseAdmin = typeof getCurrentAdmin === "function" ? getCurrentAdmin() : null;
    // Respect the currently selected local preview level as well as the server-side admin allowlist.
    if (searchButton) {
      searchButton.hidden = !(baseAdmin && Number(baseAdmin.admin_level) === 5);
      const heading=document.getElementById("admin-ip-history-heading"); if(heading) heading.hidden=!(baseAdmin && Number(baseAdmin.admin_level)===5);
      searchButton.addEventListener("click", showSearchScreen);
    }
    // Diagnostics are also restricted by the active level preview.
    if (diagnoseMenuButton) {
      diagnoseMenuButton.hidden = !(baseAdmin && Number(baseAdmin.admin_level) === 5);
    }
    backButton?.addEventListener("click", () => {
      const screen = document.getElementById("screen-ip-history-search");
      if (screen) screen.hidden = true;
      const adminScreen = document.getElementById("screen-admin");
      if (adminScreen) adminScreen.hidden = false;
      if (tg?.BackButton) tg.BackButton.show();
    });
    submitButton?.addEventListener("click", search);
    document.getElementById("ip-history-paste")?.addEventListener("click", async () => { const input=document.getElementById("ip-history-search-input"); try { const value=await navigator.clipboard.readText(); if(input) input.value=value.trim(); } catch (_) { const status=document.getElementById("ip-history-search-status"); if(status) status.textContent=tx("Не удалось прочитать буфер обмена. Разрешите доступ или вставьте адрес вручную.", "Could not read clipboard. Allow access or paste the address manually."); } });
    diagnoseMenuButton?.addEventListener("click", () => {
      if (diagnoseCard) diagnoseCard.hidden = false;
      document.getElementById("ip-history-diagnose-status").textContent = tx("Нажмите «Запустить проверку».", "Tap ‘Run diagnostics’.");
      diagnoseCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    diagnoseButton?.addEventListener("click", diagnoseHeaders);
    document.getElementById("ip-history-search-input")?.addEventListener("keydown", event => {
      if (event.key === "Enter") search();
    });
    // Wait for successful app startup; never display consent on a lock/ban screen
    // or while the Telegram Mini App / phone screen is in the background.
    window.addEventListener("buyad:consent-access-changed", () => {
      if (!consentAccessAllowed()) cancelActiveConsent();
      else record();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") cancelActiveConsent();
      else if (consentAccessAllowed()) record();
    });
    if (consentAccessAllowed()) record();
  }

  async function listSuspicious() {
    return await callFunction("list-suspicious-users", {});
  }

  window.BuyAdIpHistory = { record, listSuspicious };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();
