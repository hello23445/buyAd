(() => {
  "use strict";
  const CONSENT_VERSION = "2026-12-05-v2";
  const CONSENT_KEY = "buyAdIpHistoryConsent";
  const config = () => window.BUYAD_SUPABASE_CONFIG || {};
  const tg = () => window.Telegram?.WebApp;
  const queue = [];
  let active = false;
  let observer = null;
  let lastScreen = "";
  let lastModal = false;
  let pointerMoves = 0;
  let pointerDowns = 0;
  let pointerWindowStarted = Date.now();
  let flushTimer = null;
  let flushing = false;

  function allowed() {
    const blocked = document.getElementById("screen-blocked");
    const main = document.getElementById("screen-main");
    return localStorage.getItem(CONSENT_KEY) === CONSENT_VERSION &&
      window.__buyAdConsentAccessAllowed === true &&
      document.visibilityState === "visible" &&
      !!main && !main.hidden && (!blocked || blocked.hidden);
  }

  function record(type, data = {}, count = 1) {
    if (!allowed()) return;
    if (queue.length >= 100) queue.shift();
    queue.push({ type, data, count, at: new Date().toISOString() });
    if (queue.length >= 20) flush();
  }

  async function flush() {
    if (flushing || !queue.length || !allowed()) return;
    const cfg = config();
    const webApp = tg();
    if (!cfg.enabled || !cfg.url || !cfg.anonKey || !webApp?.initData) return;
    const batch = queue.slice(0, 20);
    flushing = true;
    try {
      const response = await fetch(String(cfg.url).replace(/\/$/, "") + "/functions/v1/record-security-events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": cfg.anonKey,
          "Authorization": "Bearer " + cfg.anonKey
        },
        body: JSON.stringify({ initData: webApp.initData, consentVersion: CONSENT_VERSION, events: batch })
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const result = await response.json().catch(() => ({}));
      if (result.ok !== true) throw new Error("Server did not confirm event storage");
      queue.splice(0, batch.length);
    } catch (error) {
      console.warn("BuyAd security telemetry will be retried:", error);
    } finally {
      flushing = false;
    }
  }

  function visibleScreen() {
    return document.querySelector(".screen:not([hidden])")?.id || "";
  }

  function inspectUi() {
    if (!allowed()) return;
    const screen = visibleScreen();
    if (screen && screen !== lastScreen) {
      record("screen_transition", { from: lastScreen, to: screen });
      lastScreen = screen;
    }
    const modal = !!document.querySelector(".modal-overlay:not([hidden])");
    if (modal && !lastModal) record("modal_open");
    lastModal = modal;
  }

  function menuName(element) {
    const id = String(element?.id || "");
    const map = {
      "nav-create":"create", "nav-myads":"myads", "nav-crystals":"crystals",
      "nav-admin":"admin", "btn-open-settings":"settings", "nav-rules":"rules"
    };
    return map[id] || "other";
  }

  function start() {
    if (active || !allowed()) return;
    active = true;
    lastScreen = visibleScreen();
    if (observer) observer.disconnect();
    observer = new MutationObserver(inspectUi);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden", "class", "style"] });

    document.addEventListener("click", event => {
      if (!allowed()) return;
      const menu = event.target?.closest?.(".menu__item, [id^='nav-'], #btn-open-settings");
      if (menu) record("menu_open", { menu: menuName(menu) });
    }, true);

    document.addEventListener("pointermove", () => {
      if (allowed()) pointerMoves++;
    }, { passive: true });

    document.addEventListener("pointerdown", () => {
      if (!allowed()) return;
      pointerDowns++;
      const now = Date.now();
      if (now - pointerWindowStarted >= 10000) {
        if (pointerDowns >= 45) record("ui_activity_burst", {}, pointerDowns);
        pointerDowns = 0;
        pointerWindowStarted = now;
      }
    }, { passive: true });

    document.addEventListener("keydown", event => {
      if (allowed() && event.ctrlKey && event.shiftKey && String(event.key).toLowerCase() === "i") {
        record("devtools_shortcut");
      }
    }, true);

    flushTimer = setInterval(() => {
      if (!allowed()) return;
      if (pointerMoves >= 50) record("pointer_activity", {}, pointerMoves);
      pointerMoves = 0;
      if (pointerDowns >= 45) record("ui_activity_burst", {}, pointerDowns);
      pointerDowns = 0;
      pointerWindowStarted = Date.now();
      flush();
    }, 15000);
    inspectUi();
  }

  window.addEventListener("buyad:consent-updated", start);
  window.addEventListener("buyad:consent-access-changed", () => {
    if (allowed()) start();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && allowed()) start();
    else flush();
  });

  window.BuyAdSecurityTelemetry = { record, flush };
  if (allowed()) start();
})();