(() => {
  'use strict';

  const PRELOAD_KEY = 'buyAdStartupPreflight';
  const REFERRAL_START_KEY = 'buyAdReferralStartParam';
  const $ = id => document.getElementById(id);
  const text = value => { const node = $('preloader-text'); if (node) node.textContent = value; };
  const log = (...args) => console.info('[BuyAd startup]', ...args);
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const safeJson = value => { try { return JSON.parse(value); } catch (_) { return null; } };

  function savedIps() {
    const raw = localStorage.getItem('userAPIs');
    const parsed = safeJson(raw) ?? raw;
    const found = new Set();
    const valid = value => {
      const ip = String(value || '').trim();
      return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(ip) && ip.split('.').every(part => Number(part) >= 0 && Number(part) <= 255)
        || ip.includes(':') && /^[0-9a-f:]+$/i.test(ip);
    };
    const collect = value => {
      if (typeof value === 'string') {
        value.split(/[\s,;]+/).map(v => v.trim()).filter(valid).forEach(v => found.add(v.toLowerCase()));
      } else if (Array.isArray(value)) value.forEach(collect);
      else if (value && typeof value === 'object') Object.entries(value).forEach(([key, item]) => {
        if (/^(ip|address|api|userapi)$/i.test(key) || typeof item === 'object') collect(item);
        else if (typeof item === 'string' && valid(item)) collect(item);
      });
    };
    collect(parsed);
    return [...found];
  }

  function jsonpPrivateCall(action, params = {}) {
    return new Promise((resolve, reject) => {
      if (typeof GAS_PRIVATE_DATA_URL !== 'string' || !GAS_PRIVATE_DATA_URL) {
        reject(new Error('Private data endpoint is not configured.'));
        return;
      }
      const callbackName = '__buyadBootstrap_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
      const query = new URLSearchParams({
        action,
        initData: String(window.Telegram?.WebApp?.initData || ''),
        userToken: String(localStorage.getItem('get_UserToken') || ''),
        callback: callbackName
      });
      if (params.userIp) query.set('userIp', params.userIp);
      if (Array.isArray(params.userIPs)) query.set('userIPs', JSON.stringify(params.userIPs));
      const script = document.createElement('script');
      let settled = false;
      const finish = (error, result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
        script.remove();
        error ? reject(error) : resolve(result);
      };
      const timer = setTimeout(() => finish(new Error('Private server timeout')), 15000);
      window[callbackName] = result => finish(null, result);
      script.onerror = () => finish(new Error('Private server request failed'));
      script.src = GAS_PRIVATE_DATA_URL + (GAS_PRIVATE_DATA_URL.includes('?') ? '&' : '?') + query.toString();
      document.head.appendChild(script);
    });
  }

  async function getPublicIp() {
    const cached = localStorage.getItem('buyAdStartupIp');
    const cachedAt = Number(localStorage.getItem('buyAdStartupIpAt') || 0);
    if (cached && Date.now() - cachedAt < 5 * 60 * 1000) return cached;
    const endpoints = [
      async signal => {
        const response = await fetch('https://api.ipify.org?format=json', { cache: 'no-store', signal });
        if (!response.ok) throw new Error('ipify failed');
        return (await response.json()).ip;
      },
      async signal => {
        const response = await fetch('https://api64.ipify.org?format=json', { cache: 'no-store', signal });
        if (!response.ok) throw new Error('ipify64 failed');
        return (await response.json()).ip;
      },
      async signal => {
        const response = await fetch('https://www.cloudflare.com/cdn-cgi/trace', { cache: 'no-store', signal });
        if (!response.ok) throw new Error('Cloudflare trace failed');
        return ((await response.text()).match(/^ip=(.+)$/m) || [])[1] || '';
      }
    ];
    for (const request of endpoints) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      try {
        const ip = String(await request(controller.signal) || '').trim();
        if (ip) {
          localStorage.setItem('buyAdStartupIp', ip);
          localStorage.setItem('buyAdStartupIpAt', String(Date.now()));
          const list = savedIps();
          if (!list.includes(ip.toLowerCase())) {
            list.push(ip.toLowerCase());
            localStorage.setItem('userAPIs', JSON.stringify(list));
          }
          return ip;
        }
      } catch (error) {
        log('IP endpoint unavailable:', error?.message || error);
      } finally {
        clearTimeout(timeout);
      }
    }
    return cached || '';
  }

  function parsePublicValue(source, name) {
    const match = source.match(new RegExp("export\\s+const\\s+" + name + "\\s*=\\s*(['\\\"])(.*?)\\1\\s*;"));
    return match ? match[2] : '';
  }

  function normalizeList(value) {
    return Array.isArray(value) ? value : [];
  }

  // Apply saved appearance and language before requesting the global app status.
  function applySavedUserSettings() {
    const language = String(localStorage.getItem('lang') || localStorage.getItem('language') || 'ru').toLowerCase();
    const savedTheme = String(localStorage.getItem('theme') || 'system').toLowerCase();
    const hour = new Date().getHours();
    let theme = savedTheme;

    if (theme === 'auto') theme = hour >= 7 && hour < 19 ? 'light' : 'dark';
    else if (theme === 'system' || !theme) {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light' : 'dark';
    }
    if (theme !== 'light') theme = 'dark';

    document.documentElement.lang = language === 'en' ? 'en' : 'ru';
    document.documentElement.style.colorScheme = theme;
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(theme);

    const isLight = theme === 'light';
    const background = isLight ? '#ffffff' : '#0b1220';
    const foreground = isLight ? '#121212' : '#e6e9f0';
    const muted = isLight ? '#333333' : '#cbd3ff';
    document.body.style.background = background;
    document.body.style.color = foreground;

    const preloader = document.querySelector('.preloader');
    if (preloader) {
      preloader.style.background = background;
      preloader.style.color = muted;
    }
    const spinner = document.querySelector('.spinner');
    if (spinner) {
      spinner.style.borderColor = isLight ? 'rgba(0,0,0,.15)' : 'rgba(255,255,255,.15)';
      spinner.style.borderTopColor = '#4f6cff';
    }
    const label = $('preloader-text');
    if (label) label.style.color = muted;

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', background);

    const messages = language === 'en' ? {
      init: 'Initializing…',
      referral: 'Loading referral system data',
      local: 'Loading local check data…',
      status: 'Checking status…',
      data: 'Loading data…',
      continuation: 'Continuing data loading…',
      config: 'Loading configuration…'
    } : {
      init: 'Инициализация…',
      referral: 'Загрузка данных реферальной системы',
      local: 'Загрузка данных локальных проверок…',
      status: 'Проверка статуса…',
      data: 'Загрузка данных…',
      continuation: 'Продолжение загрузки данных…',
      config: 'Загрузка конфигурации…'
    };
    window.__buyAdStartupMessages = messages;
    return { language, theme: savedTheme, resolvedTheme: theme };
  }

  async function run() {
    try { sessionStorage.removeItem('buyAdStartupCrystals'); } catch (_) {}
    const tg = window.Telegram?.WebApp;
    try { tg?.ready?.(); tg?.expand?.(); } catch (_) {}

    const userSettings = applySavedUserSettings();
    text(window.__buyAdStartupMessages.init);
    await sleep(80);

    // Keep the app's persistent identity stable across the bootstrap/full-app page transition.
    if (!localStorage.getItem('get_UserToken')) {
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let token = '';
      for (let i = 0; i < 16; i++) token += alphabet[Math.floor(Math.random() * alphabet.length)];
      localStorage.setItem('get_UserToken', token);
    }

    const telegramId = String(tg?.initDataUnsafe?.user?.id || '');
    const token = String(localStorage.getItem('get_UserToken') || '');
    const startParam = String(tg?.initDataUnsafe?.start_param || '');
    try { if (startParam) sessionStorage.setItem(REFERRAL_START_KEY, startParam); } catch (_) {}

    // 2. Check whether the app is globally available using the public switch.
    let publicConfigText = '';
    let publicConfigLoaded = false;
    let appClosed = false;
    try {
      const response = await fetch('./admin2.js', { cache: 'no-store' });
      if (!response.ok) throw new Error('admin2.js: ' + response.status);
      publicConfigText = await response.text();
      publicConfigLoaded = true;
      appClosed = parsePublicValue(publicConfigText, 'CloseApp') === 'closed';
    } catch (error) {
      log('Could not read public app status; full app will retry:', error);
    }
    const isAdmin = (typeof ADMINS !== 'undefined' ? ADMINS : []).some(
      admin => admin.admin_token === token && Number(admin.admin_level) >= 1
    ) || (typeof ADMIN_TOKENS !== 'undefined' && ADMIN_TOKENS.includes(token));

    // Если приложение закрыто, обычному пользователю сразу показываем окно
    // и прекращаем bootstrap: рефералы, IP, ограничения и конфигурация не загружаются.
    if (appClosed && !isAdmin) {
      log('The application is closed; stopping startup for a non-admin user.');
      const preloader = document.querySelector('.preloader');
      if (preloader) preloader.remove();

      const language = userSettings.language === 'en' ? 'en' : 'ru';
      const overlay = document.createElement('div');
      overlay.setAttribute('role', 'presentation');
      Object.assign(overlay.style, {
        position: 'fixed', inset: '0', zIndex: '99999',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px', background: 'rgba(0,0,0,.68)',
        backdropFilter: 'blur(5px)', WebkitBackdropFilter: 'blur(5px)'
      });

      const dialog = document.createElement('section');
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-labelledby', 'buyad-closed-title');
      Object.assign(dialog.style, {
        width: 'min(100%, 360px)', padding: '24px',
        borderRadius: '20px', textAlign: 'center',
        background: userSettings.resolvedTheme === 'light' ? '#ffffff' : '#172033',
        color: userSettings.resolvedTheme === 'light' ? '#171717' : '#f1f4fb',
        boxShadow: '0 18px 60px rgba(0,0,0,.35)',
        fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'
      });

      const title = document.createElement('h2');
      title.id = 'buyad-closed-title';
      title.textContent = language === 'en' ? 'Attention' : 'Внимание';
      Object.assign(title.style, { margin: '0 0 12px', fontSize: '20px', fontWeight: '700' });

      const message = document.createElement('p');
      message.textContent = language === 'en'
        ? 'A technical break is currently in progress in the application.'
        : 'На данный момент проводится технический перерыв в приложении.';
      Object.assign(message.style, { margin: '0 0 10px', fontSize: '15px', lineHeight: '1.5', opacity: '.9' });

      const unavailable = document.createElement('p');
      unavailable.textContent = language === 'en'
        ? 'The application is temporarily unavailable.'
        : 'Приложение временно недоступно.';
      Object.assign(unavailable.style, { margin: '0 0 10px', fontSize: '15px', lineHeight: '1.5', opacity: '.9' });

      const news = document.createElement('p');
      Object.assign(news.style, { margin: '0 0 18px', fontSize: '14px', lineHeight: '1.5', fontWeight: '600' });

      const newsLink = document.createElement('a');
      newsLink.href = 'https://t.me/NickNaymes2Bot';
      newsLink.target = '_blank';
      newsLink.rel = 'noopener noreferrer';
      newsLink.textContent = '@NickNaymes2Bot';
      Object.assign(newsLink.style, { color: '#69a9ff', textDecoration: 'underline' });
      news.append(newsLink, document.createTextNode(' – ' + (language === 'en' ? 'Bot news.' : 'Новости бота.')));

      const newsButton = document.createElement('a');
      newsButton.href = 'https://t.me/NickNaymes2Bot';
      newsButton.target = '_blank';
      newsButton.rel = 'noopener noreferrer';
      newsButton.textContent = language === 'en' ? 'Open news' : 'Открыть новости';
      Object.assign(newsButton.style, {
        display: 'block', width: '100%', boxSizing: 'border-box',
        padding: '13px 18px', borderRadius: '12px',
        background: '#3987f6', color: '#ffffff',
        textDecoration: 'none', fontSize: '15px', fontWeight: '700'
      });

      dialog.append(title, message, unavailable, news, newsButton);
      overlay.appendChild(dialog);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';
      return;
    }

    // Restore the saved Telegram Mini App size before continuing startup.
    try {
      const savedSize = localStorage.getItem('appSize') || 'normal';
      const isiPhone = /iPhone/i.test(navigator.userAgent);
      if (savedSize === 'fullscreen') {
        if (typeof tg?.requestFullscreen === 'function') tg.requestFullscreen();
        else if (typeof tg?.web_app_request_fullscreen === 'function') tg.web_app_request_fullscreen();
        else if (typeof tg?.request_fullscreen === 'function') tg.request_fullscreen();
        if (isiPhone) document.body.classList.add('iphone-fullscreen');
      } else {
        if (typeof tg?.exitFullscreen === 'function') tg.exitFullscreen();
        else if (typeof tg?.exit_fullscreen === 'function') tg.exit_fullscreen();
        else if (typeof tg?.exitFullScreen === 'function') tg.exitFullScreen();
        if (isiPhone) document.body.classList.remove('iphone-fullscreen');
      }
    } catch (error) { log('Could not restore saved app size:', error); }

    // Preload account counters and payment availability on the lightweight entry page.
    const startupUserId = String(telegramId || localStorage.getItem('fallbackUserId') || '');
    const gasEnabled = parsePublicValue(publicConfigText, 'GASESES') !== 'no';
    const paymentStatus = parsePublicValue(publicConfigText, 'Purchases2') === 'no' ? 'disabled' : 'enabled';
    localStorage.setItem('buyAdPaymentsStatus', paymentStatus);
    if (startupUserId && gasEnabled) {
      const safeJsonResponse = async url => {
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      };
      const [crystalResult, pendingResult, adsResult] = await Promise.allSettled([
        safeJsonResponse(GAS_SYS_URL + '?action=getUserCrystals&userID=' + encodeURIComponent(startupUserId)),
        safeJsonResponse(GAS_SYS_URL + '?action=getMyPending&userID=' + encodeURIComponent(startupUserId)),
        safeJsonResponse(GAS_ADS_URL + '?action=getMyAds&userID=' + encodeURIComponent(startupUserId))
      ]);
      if (crystalResult.status === 'fulfilled' && Number.isFinite(Number(crystalResult.value?.crystals))) {
        const startupBalance = Number(crystalResult.value.crystals);
        localStorage.setItem('crystals', String(startupBalance));
        try { sessionStorage.setItem('buyAdStartupCrystals', JSON.stringify({ balance: startupBalance, loadedAt: Date.now() })); } catch (_) {}
      }
      if (pendingResult.status === 'fulfilled' && adsResult.status === 'fulfilled') {
        const pending = Array.isArray(pendingResult.value) ? pendingResult.value.length : 0;
        const approved = Array.isArray(adsResult.value) ? adsResult.value.filter(ad => (ad.status || 'approved') !== 'rejected').length : 0;
        localStorage.setItem('adsCount', String(pending + approved));
      }
    }

    // 3. Process Telegram startapp referral registration before the Users row is initialized.
    text(window.__buyAdStartupMessages.referral);
    try {
      if (typeof window.BuyAdReferralBootstrap === 'function') {
        await window.BuyAdReferralBootstrap();
      }
      if (typeof window.BuyAdReferralPreloadState === 'function') {
        await window.BuyAdReferralPreloadState();
      }
    } catch (error) {
      log('Referral bootstrap failed; the full app can retry:', error);
    }

    // 4. Local checks: saved settings, local token, and locally configured blocks.
    text(window.__buyAdStartupMessages.local);
    const localBlocked = typeof blockInApp !== 'undefined' && Array.isArray(blockInApp) && blockInApp.includes(token);
    const localSettings = {
      language: localStorage.getItem('lang') || localStorage.getItem('language') || 'ru',
      theme: localStorage.getItem('theme') || 'system',
      userApis: savedIps()
    };
    await sleep(30);

    // 5. User status check (local account-level block).
    text(window.__buyAdStartupMessages.status);
    const userStatusBlocked = localBlocked;
    await sleep(30);

    // 6. Resolve the public IP.
    text(window.__buyAdStartupMessages.data);
    const ip = await getPublicIp();

    // 7. Check the token, Telegram ID and IP against the authenticated restriction endpoint.
    text(window.__buyAdStartupMessages.continuation);
    let restrictionResponse = null;
    try {
      restrictionResponse = await jsonpPrivateCall('getMyRestrictions', {
        userIp: ip,
        userIPs: [...new Set([...localSettings.userApis, ...(ip ? [ip] : [])])]
      });
    } catch (error) {
      log('Restriction pre-check unavailable; full app will retry:', error);
    }
    const restrictionData = restrictionResponse?.ok === true ? restrictionResponse.data || {} : {};
    const valueOf = entry => String(entry && typeof entry === 'object'
      ? entry.value || entry.token || entry.ip || entry.telegramId || '' : entry || '').trim();
    const isBlocked = (list, value) => !!value && normalizeList(list).some(entry => valueOf(entry) === value);
    const banByToken = isBlocked(restrictionData.BanForever, token);
    const banByTelegram = isBlocked(restrictionData.BlockedUsersTelegramID, telegramId);
    const ipCandidates = new Set([...localSettings.userApis, ...(ip ? [ip.toLowerCase()] : [])].map(v => String(v).toLowerCase()));
    const banByIp = normalizeList(restrictionData.BlockedUsersIPadresses).some(entry => {
      const value = valueOf(entry).toLowerCase();
      const explicit = String(entry && typeof entry === 'object' ? entry.ip || '' : '').toLowerCase();
      return ipCandidates.has(value) || (!!explicit && ipCandidates.has(explicit));
    });

    // If the authenticated restriction check has already confirmed a ban,
    // go straight to index2.html. Its startup gate will render the blocked
    // screen before the main menu and without waiting for the full config call.
    const restrictionAdminLevel = Number(restrictionResponse?.admin?.admin_level || 0);
    const confirmedIpBan = restrictionAdminLevel >= 5 ? false : banByIp;
    const confirmedBan = banByToken || banByTelegram || confirmedIpBan;
    if (restrictionResponse?.ok === true && confirmedBan) {
      const blockedConfig = {
        BanForever: normalizeList(restrictionData.BanForever),
        BlockCreateAds: normalizeList(restrictionData.BlockCreateAds),
        BlockedUsersTelegramID: normalizeList(restrictionData.BlockedUsersTelegramID),
        BlockedUsersIPadresses: normalizeList(restrictionData.BlockedUsersIPadresses),
        CloseApp: parsePublicValue(publicConfigText, 'CloseApp'),
        GASESES: parsePublicValue(publicConfigText, 'GASESES'),
        Purchases2: parsePublicValue(publicConfigText, 'Purchases2'),
        disableCreateAds2: parsePublicValue(publicConfigText, 'disableCreateAds2'),
        disableEditingAds: parsePublicValue(publicConfigText, 'disableEditingAds'),
        UserWarnings: normalizeList(restrictionData.UserWarnings),
        UserLogs: []
      };
      const blockedPreflight = {
        version: 1,
        createdAt: Date.now(),
        expiresAt: Date.now() + 45000,
        telegramId,
        token,
        ip,
        isIpBlocked: confirmedIpBan,
        isTokenBlocked: banByToken,
        isTelegramBlocked: banByTelegram,
        userStatusBlocked,
        appClosed: false,
        isMainAdmin: restrictionAdminLevel >= 5,
        configLoaded: true,
        runtimeAdmin2Config: blockedConfig,
        localSettings,
        userSettings
      };
      try { sessionStorage.setItem(PRELOAD_KEY, JSON.stringify(blockedPreflight)); } catch (_) {}
      log('A user restriction was confirmed; opening index2.html directly to show the blocked screen.', {
        token: banByToken,
        telegram: banByTelegram,
        ip: confirmedIpBan,
        local: userStatusBlocked
      });
      const blockedNext = new URL('./index2.html', location.href);
      blockedNext.search = location.search;
      blockedNext.hash = location.hash;
      location.replace(blockedNext.toString());
      return;
    }

    // 8. Fetch the full private configuration and merge its latest restrictions.
    text(window.__buyAdStartupMessages.config);
    let adminResponse = null;
    try {
      adminResponse = await jsonpPrivateCall('getAdminData', {
        userIp: ip,
        userIPs: [...ipCandidates]
      });
    } catch (error) {
      log('Private configuration pre-load unavailable; full app will retry:', error);
    }
    const adminData = adminResponse?.ok === true ? adminResponse.data || {} : {};
    const mergedConfig = {
      BanForever: normalizeList(adminData.BanForever || restrictionData.BanForever),
      BlockCreateAds: normalizeList(adminData.BlockCreateAds || restrictionData.BlockCreateAds),
      BlockedUsersTelegramID: normalizeList(adminData.BlockedUsersTelegramID || restrictionData.BlockedUsersTelegramID),
      BlockedUsersIPadresses: normalizeList(adminData.BlockedUsersIPadresses || restrictionData.BlockedUsersIPadresses),
      CloseApp: parsePublicValue(publicConfigText, 'CloseApp'),
      GASESES: parsePublicValue(publicConfigText, 'GASESES'),
      Purchases2: parsePublicValue(publicConfigText, 'Purchases2'),
      disableCreateAds2: parsePublicValue(publicConfigText, 'disableCreateAds2'),
      disableEditingAds: parsePublicValue(publicConfigText, 'disableEditingAds'),
      UserWarnings: normalizeList(adminData.UserWarnings || restrictionData.UserWarnings),
      UserLogs: []
    };
    // Load the user's punishment history on the lightweight index.html page,
    // before handing control to index2.html. This is non-blocking for startup.
    let punishmentHistoryPreload = {
      ok: false,
      error: 'История наказаний пока недоступна.',
      history: [],
      loadedAt: Date.now()
    };
    try {
      const currentUserWarnings = mergedConfig.UserWarnings.filter(row =>
        row && (
          (token && String(row.token || '') === token) ||
          (telegramId && String(row.telegramId || '') === telegramId)
        )
      );
      if (currentUserWarnings.length) {
        try {
          await jsonpPrivateCall('syncMyWarningHistory', { entries: currentUserWarnings });
        } catch (syncError) {
          log('Could not sync warning history during startup:', syncError);
        }
      }
      const historyResponse = await jsonpPrivateCall('getMyPunishmentHistory', {
        userIp: ip,
        userIPs: [...ipCandidates]
      });
      if (historyResponse?.ok === true && historyResponse.data) {
        const records = Array.isArray(historyResponse.data.history) ? historyResponse.data.history.slice() : [];
        const knownWarnings = new Set(records.map(row => String(row.warningId || row.id || '')).filter(Boolean));
        currentUserWarnings.forEach(row => {
          const id = String(row.id || '');
          if (id && !knownWarnings.has(id)) {
            records.push({
              id,
              warningId: id,
              type: 'warning',
              sourceList: 'UserWarnings',
              targetType: row.token ? 'token' : 'telegramId',
              targetIdentifier: row.token || row.telegramId || '',
              targetToken: row.token || '',
              targetTelegramId: row.telegramId || '',
              reason: row.reason || '',
              issuedAt: row.issuedAt || row.timestamp || row.createdAt || '',
              expiresAt: row.lockUntil || row.removeAt || '',
              durationDays: row.lockUntil ? 5 : 2,
              count: row.count || '',
              adminName: row.adminName || '',
              adminNameHidden: row.adminNameHidden === true,
              adminTelegramId: row.adminTelegramId || '',
              removedAt: '',
              removalReason: ''
            });
          }
        });
        punishmentHistoryPreload = {
          ok: true,
          history: records,
          loadedAt: Date.now()
        };
      } else {
        punishmentHistoryPreload.error = historyResponse?.error || 'Не удалось загрузить историю наказаний.';
      }
    } catch (historyError) {
      punishmentHistoryPreload.error = historyError?.message || String(historyError);
      log('Punishment history preload failed; startup will continue:', historyError);
    }

    const adminLevel = Number(adminResponse?.admin?.admin_level || restrictionResponse?.admin?.admin_level || 0);
    const finalBanByToken = isBlocked(mergedConfig.BanForever, token);
    const finalBanByTelegram = isBlocked(mergedConfig.BlockedUsersTelegramID, telegramId);
    const finalBanByIp = !(
      adminLevel >= 5
    ) && normalizeList(mergedConfig.BlockedUsersIPadresses).some(entry => {
      const value = valueOf(entry).toLowerCase();
      const explicit = String(entry && typeof entry === 'object' ? entry.ip || '' : '').toLowerCase();
      return ipCandidates.has(value) || (!!explicit && ipCandidates.has(explicit));
    });

    const preflight = {
      version: 1,
      createdAt: Date.now(),
      expiresAt: Date.now() + 45000,
      telegramId,
      token,
      ip,
      isIpBlocked: adminLevel >= 5 ? false : (finalBanByIp || banByIp),
      isTokenBlocked: finalBanByToken || banByToken,
      isTelegramBlocked: finalBanByTelegram || banByTelegram,
      userStatusBlocked,
      appClosed: appClosed || mergedConfig.CloseApp === 'closed',
      isMainAdmin: adminLevel >= 5,
      configLoaded: publicConfigLoaded && (adminResponse?.ok === true || restrictionResponse?.ok === true),
      runtimeAdmin2Config: mergedConfig,
      punishmentHistory: punishmentHistoryPreload,
      localSettings,
      userSettings
    };
    try { sessionStorage.setItem(PRELOAD_KEY, JSON.stringify(preflight)); } catch (_) {}
    log('Preflight finished', {
      configLoaded: preflight.configLoaded,
      ipDetected: !!ip,
      blocked: preflight.isTokenBlocked || preflight.isTelegramBlocked || preflight.isIpBlocked || preflight.userStatusBlocked,
      appClosed: preflight.appClosed
    });

    // Preserve Telegram query parameters and startapp information for the next document.
    const next = new URL('./index2.html', location.href);
    next.search = location.search;
    next.hash = location.hash;
    location.replace(next.toString());
  }

  run().catch(error => {
    console.error('[BuyAd startup] Bootstrap failed:', error);
    text('Не удалось завершить инициализацию. Продолжаем запуск…');
    try {
      sessionStorage.setItem(PRELOAD_KEY, JSON.stringify({
        version: 1, createdAt: Date.now(), expiresAt: Date.now() + 10000,
        telegramId: String(window.Telegram?.WebApp?.initDataUnsafe?.user?.id || ''),
        token: String(localStorage.getItem('get_UserToken') || ''),
        configLoaded: false,
        punishmentHistory: { ok: false, history: [], error: 'История наказаний не загружена.', loadedAt: Date.now() }
      }));
    } catch (_) {}
    const next = new URL('./index2.html', location.href);
    next.search = location.search;
    next.hash = location.hash;
    location.replace(next.toString());
  });
})();