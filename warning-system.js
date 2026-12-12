/* BuyAd warnings and client-side audit UI.
 * IMPORTANT: this browser-only store is a development fallback, not a shared audit backend.
 * Warnings are stored centrally in admin2.js; audit logging is disabled.
 */
(() => {
  'use strict';

  const WARN_KEY = 'buyAdWarningsV2';
  const WARN_HIDE_NAME_KEY = 'buyAdHideWarningIssuerName';
  const LEGACY_WARN_KEY = 'buyAdWarningsV1';
  const USER_LOG_KEY = 'buyAdUserLogsV2';
  const ADMIN_LOG_KEY = 'buyAdAdminLogsV2';
  const MAX_LOG_ROWS = 10000;
  const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;
  const FIVE_DAYS = 5 * 24 * 60 * 60 * 1000;

  const safeRead = key => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (_) {
      return [];
    }
  };
  // Local cache keeps the existing synchronous UI responsive. The canonical
  // records are synchronized with the repository via the existing token broker.
  let cloudReady = false;
  let cloudTokenPromise = null;
  const cloudQueues = new Map();
  const getGitHubToken = () => {
    if (!cloudTokenPromise) cloudTokenPromise = fetch('https://script.google.com/macros/s/AKfycbzTDNI5q2qAUWHoXsm5KJWlnrv0ivvK5LI6Gbevp9A-u31L48D0wZbWuDnD-X52vo-MOA/exec', { cache: 'no-store' })
      .then(response => { if (!response.ok) throw new Error('Не удалось получить GitHub API token'); return response.json(); })
      .then(data => { if (!data.token) throw new Error('GitHub API token отсутствует'); return data.token; });
    return cloudTokenPromise;
  };
  const githubGet = async path => {
    const token = await getGitHubToken();
    const response = await fetch('https://api.github.com/repos/hello23445/buyAd/contents/' + path, {
      headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('GitHub read failed for ' + path + ': ' + response.status);
    const file = await response.json();
    const decoded = decodeURIComponent(escape(atob(String(file.content || '').replace(/\s/g, ''))));
    return { token, sha: file.sha, content: decoded };
  };
  const githubPut = async (path, content, message) => {
    const token = await getGitHubToken();
    for (let attempt = 0; attempt < 3; attempt++) {
      const current = await githubGet(path);
      const response = await fetch('https://api.github.com/repos/hello23445/buyAd/contents/' + path, {
        method: 'PUT',
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, content: btoa(unescape(encodeURIComponent(content))), sha: current.sha })
      });
      if (response.ok) return response.json();
      if (response.status !== 409 && response.status !== 422) throw new Error('GitHub write failed for ' + path + ': ' + response.status);
    }
    throw new Error('Не удалось сохранить ' + path + ': файл изменялся одновременно несколько раз.');
  };
  let cloudWarningsLoaded = false;
  let cloudUserLogsLoaded = false;
  // Warning writes are serialized to avoid conflicting GitHub updates.
  let cloudWriteQueue = Promise.resolve();
  const persistArray = (exportName, rows, message) => {
    const run = async () => {
      if (exportName === 'UserWarnings' && !cloudWarningsLoaded) throw new Error('Данные предупреждений ещё не загружены из GitHub.');
      if (exportName === 'UserLogs' && !cloudUserLogsLoaded) throw new Error('Журнал пользователей ещё не загружен из GitHub.');
      const serialized = JSON.stringify(rows);
      const pattern = new RegExp('((?:export\\s+)?(?:let|const|var)\\s+' + exportName + '\\s*=\\s*)(\\[[\\s\\S]*?\\])(\\s*;)', 'm');
      for (let attempt = 0; attempt < 3; attempt++) {
        const current = await githubGet('admin2.js');
        if (!pattern.test(current.content)) throw new Error('В admin2.js не найден массив ' + exportName);
        const updated = current.content.replace(pattern, (_, before, _old, after) => before + serialized + after);
        const token = await getGitHubToken();
        const response = await fetch('https://api.github.com/repos/hello23445/buyAd/contents/admin2.js', {
          method: 'PUT',
          headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, content: btoa(unescape(encodeURIComponent(updated))), sha: current.sha })
        });
        if (response.ok) return response.json();
        if (response.status !== 409 && response.status !== 422) {
          const detail = await response.text().catch(() => '');
          throw new Error('GitHub API вернул ' + response.status + (detail ? ': ' + detail.slice(0, 250) : ''));
        }
      }
      throw new Error('Файл admin2.js постоянно меняется; не удалось сохранить данные после 3 попыток.');
    };
    cloudWriteQueue = cloudWriteQueue.catch(() => {}).then(run);
    return cloudWriteQueue;
  };
  const persistWarnings = rows => persistArray('UserWarnings', rows, 'Save user warnings');
  // IP history is no longer written to the public GitHub repository.
  const persistUserLogs = () => Promise.reject(new Error('IP history storage is handled by Supabase'));
  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn('BuyAd local storage failed:', error);
      return false;
    }
  };
    let cloudWarningsRequest = null;
  async function loadCloudWarnings() {
    if (cloudWarningsRequest) return cloudWarningsRequest;
    cloudWarningsRequest = (async () => {
    try {
      const current = await githubGet('admin2.js');
      const match = current.content.match(/(?:export\s+)?const UserWarnings\s*=\s*(\[[\s\S]*?\])\s*;/);
      const remoteWarnings = match ? JSON.parse(match[1]) : [];
      const normalized = Array.isArray(remoteWarnings) ? remoteWarnings : [];
      safeWriteCache(WARN_KEY, normalized);
      cloudWarningsLoaded = true;
      refresh();
      return normalized;
    } catch (error) {
      console.error('Не удалось загрузить предупреждения из GitHub:', error);
      return null;
    } finally {
      cloudWarningsRequest = null;
    }
    })();
    return cloudWarningsRequest;
  }
  const safeWriteCache = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  };
  const currentAdmin = () => {
    try { return typeof getCurrentAdmin === 'function' ? getCurrentAdmin() : null; }
    catch (_) { return null; }
  };
  const currentToken = () => String(localStorage.getItem('get_UserToken') || localStorage.getItem('token') || localStorage.getItem('userToken') || '');
  const currentTelegramId = () => String(window.Telegram?.WebApp?.initDataUnsafe?.user?.id || '');
  const currentLevel = () => Number(currentAdmin()?.admin_level || 0);
  const hasWarningPermission = permission => {
    try {
      if (typeof adminHasPermission === 'function') return adminHasPermission(permission);
    } catch (_) {}
    return currentLevel() >= 2;
  };
  const localDate = (date = new Date()) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  };
  const currentLang = () => localStorage.getItem('lang') === 'en' ? 'en' : 'ru';
  const tx = (ru, en) => currentLang() === 'ru' ? ru : en;
  const tr = (key, fallbackRu, fallbackEn) => {
    const lang = currentLang();
    return (typeof i18n !== 'undefined' && i18n[lang] && i18n[lang][key]) || (lang === 'ru' ? fallbackRu : fallbackEn);
  };
  const formatDate = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString(currentLang() === 'ru' ? 'ru-RU' : 'en-GB');
  };
  const formatDateTime = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString(currentLang() === 'ru' ? 'ru-RU' : 'en-GB');
  };
  const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const adminName = () => {
    const admin = currentAdmin();
    if (!admin) return '';
    return String(admin.admin_name || (currentLang() === 'ru' ? 'Администратор ' + currentLevel() + ' уровня' : 'Administrator level ' + currentLevel()));
  };
  const adminNameHidden = () => currentLevel() === 5 && localStorage.getItem(WARN_HIDE_NAME_KEY) === 'true';
  const actor = () => {
    const admin = currentAdmin();
    return {
      adminToken: admin?.admin_token || '',
      adminTelegramId: currentTelegramId(),
      adminName: adminName(),
      adminNameHidden: adminNameHidden(),
      adminLevel: currentLevel()
    };
  };
  const targetFromInput = value => {
    const normalized = String(value || '').trim();
    if (!normalized) return null;
    return /^\d{4,}$/.test(normalized) ? { telegramId: normalized } : { token: normalized };
  };
  const targetMatches = (row, target) =>
    !!target && (
      (target.token && String(row.token || '') === String(target.token)) ||
      (target.telegramId && String(row.telegramId || '') === String(target.telegramId))
    );
  const warningTime = row => {
    const candidates = [row && row.issuedAt, row && row.timestamp, row && row.createdAt, row && row.date];
    for (const value of candidates) {
      const time = Date.parse(value || '');
      if (Number.isFinite(time)) return time;
    }
    return 0;
  };
  const validIsoAfter = (value, offset, fallback = Date.now()) => {
    const parsed = Date.parse(value || '');
    return new Date((Number.isFinite(parsed) ? parsed : fallback) + offset).toISOString();
  };
  const warnings = () => {
    const current = safeRead(WARN_KEY);
    if (current.length) return current.map(row => row && typeof row === 'object' ? { ...row } : row);
    const legacy = safeRead(LEGACY_WARN_KEY);
    if (legacy.length) {
      if (safeWrite(WARN_KEY, legacy)) {
        try { localStorage.removeItem(LEGACY_WARN_KEY); } catch (_) {}
      }
      return legacy.map(row => row && typeof row === 'object' ? { ...row } : row);
    }
    return [];
  };
  const writeWarnings = rows => {
    if (!safeWrite(WARN_KEY, rows)) return Promise.reject(new Error('Не удалось обновить локальный кэш предупреждений.'));
    const persist = persistWarnings(rows);
    try { window.dispatchEvent(new CustomEvent('buyad:user-warnings-updated', { detail: { rows } })); } catch (_) {}
    return persist;
  };
  async function saveWarningHistory(operation, warning, ownRemoval = false) {
    if (!warning || !window.BuyAdPrivateData || typeof window.BuyAdPrivateData.call !== 'function') return false;
    const action = ownRemoval ? 'removeMyWarningHistory' : 'recordWarningHistory';
    const payload = ownRemoval ? { entry: warning } : { operation, entry: warning };
    const response = await window.BuyAdPrivateData.call(action, payload);
    if (!response || response.ok !== true) throw new Error(response?.error || 'Не удалось сохранить историю предупреждений.');
    return true;
  }
    const readLogRows = () => safeRead(USER_LOG_KEY);
  const logUser = () => {};
  const logAdmin = () => {};
  async function recordIpHistory() {
    // Deliberately disabled: raw IP addresses must never be written to admin2.js/GitHub.
    return false;
  }
  const warningsFor = (token, telegramId) => {
    const normalizedToken = String(token || '');
    const normalizedTelegramId = String(telegramId || '');
    return warnings().filter(row =>
      (normalizedToken && String(row.token || '') === normalizedToken) ||
      (normalizedTelegramId && String(row.telegramId || '') === normalizedTelegramId)
    ).sort((a, b) => warningTime(a) - warningTime(b));
  };

  function showMessage(title, message) {
    const pre = document.createElement('pre');
    pre.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;max-height:55vh;overflow:auto;margin:0;font:inherit;';
    pre.textContent = String(message || '');
    if (typeof openModal === 'function') openModal(title, pre, [{ text: tr('ok', 'ОК', 'OK') }]);
    else alert(title + '\n\n' + message);
  }

  function field(parent, labelText, options = {}) {
    const wrap = document.createElement('label');
    wrap.className = 'admin-create-field';
    wrap.style.display = 'grid';
    wrap.style.gap = '6px';
    wrap.style.marginBottom = '10px';
    const label = document.createElement('span');
    label.textContent = labelText;
    label.style.fontWeight = '600';
    wrap.appendChild(label);
    const input = document.createElement(options.multiline ? 'textarea' : 'input');
    if (!options.multiline) input.type = options.type || 'text';
    if (options.multiline) input.rows = options.rows || 3;
    input.placeholder = options.placeholder || '';
    input.autocomplete = 'off';
    input.style.cssText = 'width:100%;box-sizing:border-box;padding:0.75rem;border:1px solid rgba(128,128,128,.45);border-radius:10px;font:inherit;background:transparent;color:inherit;';
    if (options.required) input.required = true;
    if (options.value) input.value = options.value;
    wrap.appendChild(input);
    parent.appendChild(wrap);
    return input;
  }

  function openForm(title, build, submit, submitText = tx('Посмотреть логи', 'View logs')) {
    const body = document.createElement('div');
    body.style.display = 'grid';
    body.style.gap = '2px';
    const controls = build(body);
    const lang = localStorage.getItem('lang') || 'ru';
    if (typeof openModal !== 'function') {
      const value = prompt(title);
      if (value) submit({ value });
      return;
    }
    openModal(title, body, [
      {
        text: submitText,
        onClick: () => {
          Promise.resolve().then(() => submit(controls)).then(result => {
            if (result && result.error) {
              showMessage(tr('warningActionFailedTitle', 'Не удалось выполнить действие', 'Action failed'), result.error);
            } else if (result && result.message) {
              showMessage(result.title || tx('Готово', 'Done'), result.message);
            }
          }).catch(error => {
            showMessage(tr('warningSaveFailedTitle', 'Не удалось сохранить в GitHub', 'Could not save to GitHub'), error && error.message ? error.message : String(error));
          });
        }
      },
      { text: lang === 'ru' ? 'Отмена' : 'Cancel', class: 'btn btn--ghost' }
    ]);
  }

  function scheduleNewWarning(rows, warning) {
    const group = rows.filter(row => targetMatches(row, warning));
    group.sort((a, b) => warningTime(a) - warningTime(b));
    const last = group[group.length - 1];
    const base = Date.now() + TWO_DAYS;
    const lastRemoval = last ? Date.parse(last.removeAt || '') : NaN;
    const nextFromLast = Number.isFinite(lastRemoval) ? lastRemoval + TWO_DAYS : (last ? warningTime(last) + TWO_DAYS : base);
    const next = last ? Math.max(base, Number.isFinite(nextFromLast) ? nextFromLast : base) : base;
    warning.removeAt = new Date(next).toISOString();
  }

  function cleanupWarnings() {
    const rows = warnings();
    const now = Date.now();
    const groups = new Map();
    rows.forEach(row => {
      const key = row.token ? 't:' + row.token : 'id:' + String(row.telegramId || '');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    });
    const removeIds = new Set();
    let changed = false;

    for (const group of groups.values()) {
      group.sort((a, b) => warningTime(a) - warningTime(b));
      const lock = group.filter(row => row.lockUntil).sort((a, b) => warningTime(b) - warningTime(a))[0];
      if (lock) {
        const lockTime = Date.parse(lock.lockUntil);
        if (Number.isFinite(lockTime) && lockTime <= now) {
          group.forEach(row => removeIds.add(row.id));
          const target = { token: lock.token || '', telegramId: lock.telegramId || '' };
          logUser(target, 'warnings_cleared_after_lock', {
            reason: 'Истекла блокировка за 3/3 предупреждений',
            removedCount: group.length,
            unlockedAt: new Date().toISOString()
          });
          logAdmin('automatic_unlock_and_clear', {
            targetToken: target.token,
            targetTelegramId: target.telegramId,
            reason: 'Истекла блокировка за 3/3 предупреждений',
            removedCount: group.length
          });
          changed = true;
        }
        continue;
      }

      group.forEach(row => {
        if (!row.removeAt) {
          row.removeAt = validIsoAfter(row.issuedAt || row.timestamp || row.createdAt || row.date, TWO_DAYS);
          changed = true;
        }
      });
      for (const row of group) {
        const removeAt = Date.parse(row.removeAt);
        if (!Number.isFinite(removeAt) || removeAt > now) continue;
        removeIds.add(row.id);
        const target = { token: row.token || '', telegramId: row.telegramId || '' };
        logUser(target, 'warning_removed_automatically', {
          warningId: row.id,
          reason: 'Системное снятие предупреждения через 2 дня',
          remainingWarnings: Math.max(0, group.filter(item => !removeIds.has(item.id)).length - 1),
          issuedAt: row.issuedAt,
          scheduledRemovalAt: row.removeAt
        });
        logAdmin('warning_removed_automatically', {
          targetToken: target.token,
          targetTelegramId: target.telegramId,
          reason: 'Системное снятие предупреждения через 2 дня',
          warningId: row.id
        });
        changed = true;
      }
    }

    // Автоматическая очистка не должна записывать admin2.js в GitHub при входе
    // или в фоновом таймере. Синхронизация в GitHub выполняется только явными
    // действиями управления предупреждениями.
    if (removeIds.size) {
      safeWriteCache(WARN_KEY, rows.filter(row => !removeIds.has(row.id)));
    } else if (changed) {
      safeWriteCache(WARN_KEY, rows);
    }
  }

  function activeLock(rows) {
    return rows.filter(row => row.lockUntil && Number.isFinite(Date.parse(row.lockUntil)) && Date.parse(row.lockUntil) > Date.now())
      .sort((a, b) => warningTime(b) - warningTime(a))[0] || null;
  }

  function showWarningLock(lock) {
    const screen = document.getElementById('screen-blocked');
    if (!screen) return;
    document.getElementById('blocked-warning-list')?.remove();
    document.querySelectorAll('.screen').forEach(item => { item.hidden = item !== screen; });
    screen.hidden = false;
    screen.dataset.warningLock = 'true';
    if (typeof window.setBlockedMainMenuControls === 'function') window.setBlockedMainMenuControls(true);

    const title = document.querySelector('#screen-blocked .blocked-title');
    const subtitle = document.querySelector('#screen-blocked .blocked-subtitle');
    if (title) title.textContent = tx('Аккаунт заблокирован за 3/3 предупреждений', 'Account blocked for 3/3 warnings');
    if (subtitle) subtitle.textContent = tx('Доступ будет восстановлен после окончания срока блокировки.', 'Access will be restored when the restriction expires.');
    const typeRow = document.getElementById('blocked-type-row');
    const type = document.getElementById('blocked-type');
    if (typeRow) typeRow.hidden = false;
    if (type) type.textContent = tx('Блокировка за 3/3 предупреждений', '3/3 warnings block');
    ['blocked-issued-row','blocked-expires-row','blocked-by-admin-row'].forEach(id => {
      const row = document.getElementById(id);
      if (row) row.hidden = true;
    });

    const reason = document.getElementById('blocked-reason');
    const reasonBox = document.getElementById('blocked-reason-box');
    const duration = document.getElementById('blocked-duration');
    const byAdmin = document.getElementById('blocked-by-admin');
    const adminLabel = lock.adminNameHidden || !lock.adminName ? tr('adminNameHidden', 'Скрыто', 'Hidden') : lock.adminName;
    if (reason) {
      reason.hidden = false;
      reason.style.whiteSpace = 'pre-line';
      reason.textContent = currentLang() === 'ru'
        ? 'Причина блокировки: 3/3 предупреждений\nПричина выдачи предупреждения: ' + (lock.reason || tr('warningNotSpecified', 'Не указана', 'Not specified')) + '\nДата выдачи: ' + formatDate(lock.issuedAt)
        : 'Reason for block: 3/3 warnings\nWarning reason: ' + (lock.reason || tr('warningNotSpecified', 'Не указана', 'Not specified')) + '\nIssued on: ' + formatDate(lock.issuedAt);
    }
    if (reasonBox) reasonBox.hidden = false;
    if (duration) {
      duration.hidden = false;
      duration.style.whiteSpace = 'pre-line';
      duration.textContent = currentLang() === 'ru'
        ? 'Разблокировка: ' + formatDateTime(lock.lockUntil) + '\nБлокировка на 5 дней'
        : 'Unlocks: ' + formatDateTime(lock.lockUntil) + '\nBlocked for 5 days';
    }
    if (byAdmin) {
      byAdmin.hidden = false;
      byAdmin.textContent = tx('Выдал: ', 'Issued by: ') + adminLabel;
    }

    document.getElementById('blocked-telegram-id')?.remove();
    const userToken = document.getElementById('user-token-blocked');
    if (userToken) userToken.textContent = currentToken() || '—';
    const telegramId = String(lock.telegramId || lock.telegram_id || currentTelegramId() || window.Telegram?.WebApp?.initDataUnsafe?.user?.id || '—');
    const telegramIdEl = document.getElementById('blocked-telegram-id-value');
    const telegramIdLabel = document.getElementById('blocked-telegram-id-label');
    if (telegramIdEl) telegramIdEl.textContent = telegramId;
    if (telegramIdLabel) telegramIdLabel.textContent = currentLang() === 'ru' ? 'Telegram ID пользователя' : 'User Telegram ID';

    const bindCopy = (buttonId, getValue, failureText) => {
      const button = document.getElementById(buttonId);
      if (!button) return;
      button.onclick = async () => {
        const value = String(getValue() || '—');
        const label = button.querySelector('span');
        const original = label ? label.textContent : '';
        try {
          if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
          else throw new Error('Clipboard API unavailable');
        } catch (_) {
          const area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
          document.body.appendChild(area);
          area.focus(); area.select(); area.setSelectionRange(0, area.value.length);
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (_) {}
          area.remove();
          if (!ok) {
            if (typeof openModal === 'function') openModal(tx('Ошибка копирования', 'Copy failed'), failureText);
            return;
          }
        }
        if (label) label.textContent = tx('Скопировано!', 'Copied!');
        button.dataset.copyState = 'success';
        button.setAttribute('aria-label', tx('Скопировано', 'Copied'));
        clearTimeout(button._copyResetTimer);
        button._copyResetTimer = setTimeout(() => {
          if (!button.isConnected) return;
          if (label) label.textContent = original;
          button.dataset.copyState = '';
          button.removeAttribute('aria-label');
        }, 3000);
      };
    };
    bindCopy('btn-copy-telegram-id-blocked', () => telegramId, tx('Не удалось скопировать Telegram ID.', 'Could not copy Telegram ID.'));
    bindCopy('btn-copy-token-blocked', () => currentToken(), tx('Не удалось скопировать токен. Вы можете выделить и скопировать его вручную.', 'Could not copy the token. You can select and copy it manually.'));

    document.querySelectorAll('#blocked-lang-buttons .seg').forEach(button => {
      button.onclick = () => {
        const lang = button.dataset.value === 'en' ? 'en' : 'ru';
        try { localStorage.setItem('lang', lang); } catch (_) {}
        document.querySelectorAll('#blocked-lang-buttons .seg').forEach(item => item.classList.toggle('active', item === button));
        if (typeof applyLang === 'function') applyLang(lang);
        const refreshedLock = activeLock(warningsFor(currentToken(), currentTelegramId()));
        if (refreshedLock) showWarningLock(refreshedLock);
      };
    });
  }

  function isWarningRestrictedPlatform(value) {
    const text = String(value || '').toLowerCase()
      .replace(/[“”„"]/g, "'")
      .replace(/[’‘]/g, "'")
      .replace(/\\s+/g, ' ')
      .trim();
    return text.includes('plchnick') || text.includes('plbotnick') || text.includes('plminiphoto') ||
      (text.includes('канал') && text.includes('создать никнейм')) ||
      (text.includes('бот') && text.includes('создать никнейм')) ||
      (text.includes('мини-приложение') && text.includes('сгенерировать фото')) ||
      (text.includes('channel') && text.includes('create nickname')) ||
      (text.includes('bot') && text.includes('create nickname')) ||
      (text.includes('mini app') && text.includes('generate photo'));
  }

  function applyPlatformRestrictions(count) {
    const blocked = count >= 1;
    const denied = isWarningRestrictedPlatform;
    document.querySelectorAll('#platform-buttons .seg').forEach(button => {
      const shouldBlock = blocked && denied(button.dataset.value || button.textContent);
      button.disabled = shouldBlock;
      if (shouldBlock) {
        button.setAttribute('aria-disabled', 'true');
        button.title = tx('Недоступно при наличии предупреждения', 'Unavailable while a warning is active');
      } else {
        button.removeAttribute('aria-disabled');
        if (button.title === 'Недоступно при наличии предупреждения' || button.title === 'Unavailable while a warning is active') button.removeAttribute('title');
      }
    });
    document.querySelectorAll('.platform-row').forEach(row => {
      const shouldBlock = blocked && denied(row.dataset.value || row.textContent);
      row.setAttribute('aria-disabled', shouldBlock ? 'true' : 'false');
      row.classList.toggle('platform-row--warning-blocked', shouldBlock);
      row.title = shouldBlock ? (tx('Недоступно при наличии предупреждения', 'Unavailable while a warning is active')) : '';
    });
  }

  const dailyAdKeys = () => {
    const keys = [];
    if (currentTelegramId()) keys.push('buyAd_warningAdCreated_' + currentTelegramId());
    if (currentToken()) keys.push('buyAd_warningAdCreated_' + currentToken());
    if (!keys.length) keys.push('buyAd_warningAdCreated_user');
    return keys;
  };
  const dailyAdUsed = () => dailyAdKeys().some(key => localStorage.getItem(key) === localDate());
  function setWarningDisabled(element, disabled) {
    if (!element) return;
    if (disabled) {
      if (element.dataset.warningDisabled !== 'true') {
        element.dataset.warningWasDisabled = element.disabled ? 'true' : 'false';
      }
      element.disabled = true;
      element.dataset.warningDisabled = 'true';
    } else if (element.dataset.warningDisabled === 'true') {
      element.disabled = element.dataset.warningWasDisabled === 'true';
      delete element.dataset.warningDisabled;
      delete element.dataset.warningWasDisabled;
    }
  }

  function refresh() {
    cleanupWarnings();
    const rows = warningsFor(currentToken(), currentTelegramId());
    const button = document.getElementById('nav-warnings');
    if (button) {
      const hasWarnings = rows.length > 0;
      button.hidden = !hasWarnings;
      button.style.display = hasWarnings ? '' : 'none';
      button.setAttribute('aria-hidden', hasWarnings ? 'false' : 'true');
    }
    applyPlatformRestrictions(rows.length);
    const lock = activeLock(rows);
    const create = document.getElementById('nav-create');
    const createAd = document.getElementById('btn-create-ad');
    if (lock) {
      showWarningLock(lock);
      setWarningDisabled(create, true);
      setWarningDisabled(createAd, true);
      return;
    }
    const blockedByDailyLimit = rows.length >= 2 && dailyAdUsed();
    // Не блокируем вход в экран создания из главного меню:
    // лимит объясняется пользователю при попытке отправить форму.
    setWarningDisabled(create, false);
    // Не блокируем кнопку формы только из-за дневного лимита —
    // обработчик отправки покажет понятное уведомление.
    setWarningDisabled(createAd, false);
    if (create) create.title = '';
    const blockedScreen = document.getElementById('screen-blocked');
    if (blockedScreen?.dataset.warningLock === 'true') {
      delete blockedScreen.dataset.warningLock;
      if (typeof window.setBlockedMainMenuControls === 'function') window.setBlockedMainMenuControls(false);
      if (typeof showMainMenu === 'function') showMainMenu();
    }
  }

  const adminWarningDailyKey = kind => 'buyAdAdminWarningDaily:' + String(currentAdmin()?.admin_token || currentToken()) + ':' + localDate() + ':' + kind;
  const getAdminWarningDailyCount = kind => {
    try { return Number(localStorage.getItem(adminWarningDailyKey(kind)) || 0); } catch (_) { return 0; }
  };
  const recordAdminWarningDailyCount = kind => {
    try { localStorage.setItem(adminWarningDailyKey(kind), String(getAdminWarningDailyCount(kind) + 1)); } catch (_) {}
  };

  async function issueWarning(targetValue, reasonValue, requestedAmount = 1) {
    const admin = currentAdmin();
    if (!cloudWarningsLoaded) return { error: currentLang() === 'ru' ? 'Подождите, пока загрузятся данные предупреждений из GitHub.' : 'Please wait while warnings load from GitHub.' };
    if (!admin || !hasWarningPermission('issueWarnings')) return { error: tx('У вас нет права выдавать предупреждения.', 'You do not have permission to issue warnings.') };
    const reason = String(reasonValue || '').trim();
    const target = targetFromInput(targetValue);
    if (!target) return { error: tr('warningTargetPlaceholder', 'Введите токен пользователя или Telegram ID.', 'Enter a user token or Telegram ID.') };

    // Self-target protection must work even when ADMINS has no Telegram ID field.
    const isCurrentAdmin = (target.telegramId && target.telegramId === currentTelegramId()) ||
      (target.token && target.token === String(admin.admin_token || ''));
    if (isCurrentAdmin) {
      return { error: tr('warningDeniedAdminHierarchy', 'Нельзя выдать варн самому себе.', 'You cannot issue a warning to yourself.') };
    }

    // Наказания для администраторов доступны только с 3-го уровня.
    // При этом администратор может наказать только администратора строго ниже себя.
    const adminsRegistry = typeof ADMINS !== 'undefined' && Array.isArray(ADMINS) ? ADMINS : [];
    // Проверяем администратора по токену И по Telegram ID, иначе можно обойти
    // иерархию, указав Telegram ID вместо токена.
    const targetAdmin = adminsRegistry.find(item => {
      const tokens = [item.admin_token, item.adminToken, item.token].filter(Boolean).map(String);
      const telegramIds = [item.telegram_id, item.telegramId, item.admin_telegram_id, item.adminTelegramId, item.user_id, item.userId].filter(Boolean).map(String);
      return (target.token && tokens.includes(String(target.token))) ||
        (target.telegramId && telegramIds.includes(String(target.telegramId)));
    });
    if (targetAdmin) {
      const actorLevel = currentLevel();
      const targetLevel = Number(targetAdmin.admin_level ?? targetAdmin.adminLevel ?? 0);
      const targetAdminToken = String(targetAdmin.admin_token ?? targetAdmin.adminToken ?? targetAdmin.token ?? '');
      const targetAdminTelegramId = String(targetAdmin.telegram_id ?? targetAdmin.telegramId ?? targetAdmin.admin_telegram_id ?? targetAdmin.adminTelegramId ?? targetAdmin.user_id ?? targetAdmin.userId ?? '');
      const isSelf = (targetAdminToken && targetAdminToken === String(admin.admin_token || '')) ||
        (targetAdminTelegramId && targetAdminTelegramId === currentTelegramId());
      if (actorLevel < 3) {
        return { error: tr('warningDeniedAdminTarget', 'Выдавать варны администраторам могут только администраторы 3-го уровня и выше.', 'Only level 3+ administrators can issue warnings to administrators.') };
      }
      const allowedAdminTarget = actorLevel === 4
        ? targetLevel >= 1 && targetLevel <= 3
        : targetLevel < actorLevel;
      if (isSelf || !allowedAdminTarget) {
        return { error: tr('warningDeniedAdminHierarchy', 'Нельзя выдать варн себе или администратору недопустимого уровня.', 'You cannot issue a warning to yourself or an administrator at an unsupported level.') };
      }
      if (actorLevel === 4 && getAdminWarningDailyCount('issued') >= 4) {
        return { error: tr('warningAdminDailyLimit', 'Достигнут дневной лимит: можно выдать не более 4 наказаний администраторам за день.', 'Daily limit reached: no more than 4 admin punishments can be issued per day.') };
      }
    }

    const amount = currentLevel() >= 4 ? Math.max(1, Math.min(3, Math.floor(Number(requestedAmount) || 1))) : 1;
    cleanupWarnings();
    const rows = warnings().map(row => row && typeof row === 'object' ? JSON.parse(JSON.stringify(row)) : row);
    const originalRows = rows.map(row => row && typeof row === 'object' ? JSON.parse(JSON.stringify(row)) : row);
    const current = rows.filter(row => targetMatches(row, target));
    if (current.length >= 3 || current.some(row => row.lockUntil)) {
      return { error: currentLang() === 'ru' ? 'У пользователя уже 3/3 предупреждения. Новое предупреждение выдать нельзя.' : 'The user already has 3/3 warnings. No more warnings can be issued.' };
    }
    if (current.length + amount > 3) {
      return { error: currentLang() === 'ru' ? 'Нельзя выдать столько предупреждений: у пользователя осталось ' + (3 - current.length) + ' до блокировки.' : 'Cannot issue that many warnings. The user has ' + (3 - current.length) + ' warning slots remaining.' };
    }

    const limits = { 2: 2, 3: 4, 4: 7, 5: Infinity };
    const limit = limits[currentLevel()] || 0;
    const adminId = admin.admin_token || currentToken();
    const today = localDate();
    const issuedToday = rows.filter(row => row.adminToken === adminId && warningTime(row) > 0 && localDate(new Date(warningTime(row))) === today).length;
    if (!(targetAdmin && currentLevel() === 4) && issuedToday + amount > limit) return { error: currentLang() === 'ru' ? 'Достигнут дневной лимит выдачи предупреждений. Осталось выдать сегодня: ' + Math.max(0, limit - issuedToday) + '.' : 'Daily warning limit reached. Remaining warnings today: ' + Math.max(0, limit - issuedToday) + '.' };

    const now = new Date();
    const hidden = adminNameHidden();
    const created = [];
    let lockUntil = '';
    for (let index = 0; index < amount; index++) {
      const count = current.length + index + 1;
      const warning = {
        id: 'warn_' + now.getTime() + '_' + index + '_' + Math.random().toString(36).slice(2, 7),
        ...target,
        reason,
        issuedAt: new Date(now.getTime() + index).toISOString(),
        adminToken: adminId,
        adminTelegramId: currentTelegramId(),
        adminName: hidden ? '' : adminName(),
        adminNameHidden: hidden,
        count
      };
      scheduleNewWarning(rows, warning);
      rows.push(warning);
      created.push(warning);
      if (count === 3) {
        lockUntil = new Date(now.getTime() + FIVE_DAYS).toISOString();
        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
          if (targetMatches(rows[rowIndex], target)) rows[rowIndex] = { ...rows[rowIndex], lockUntil, removeAt: lockUntil };
        }
      }
    }

    try { await writeWarnings(rows); } catch (error) { safeWrite(WARN_KEY, originalRows); return { error: (currentLang() === 'ru' ? 'Варн не сохранён в GitHub: ' : 'Warning was not saved to GitHub: ') + (error.message || error) }; }
    for (const warning of created) {
      try { await saveWarningHistory('issue', warning); }
      catch (historyError) { console.error('Не удалось записать выдачу предупреждения в историю:', historyError); }
    }
    if (targetAdmin && currentLevel() === 4) recordAdminWarningDailyCount('issued');
    const finalCount = current.length + amount;
    const details = {
      targetToken: target.token || '',
      targetTelegramId: target.telegramId || '',
      reason: reason || 'Не указана',
      durationDays: finalCount === 3 ? 5 : 2,
      warningCount: finalCount,
      issuedAmount: amount,
      warningIds: created.map(row => row.id),
      adminNameHidden: hidden
    };
    logAdmin('warning_issued', details);
    logUser(target, 'warning_issued', {
      reason: reason || 'Не указана',
      issuedAt: now.toISOString(),
      removeAt: created[created.length - 1]?.removeAt || '',
      adminName: hidden ? '' : adminName(),
      adminNameHidden: hidden,
      adminToken: adminId,
      adminTelegramId: currentTelegramId(),
      warningCount: finalCount,
      issuedAmount: amount,
      durationDays: finalCount === 3 ? 5 : 2,
      lockUntil
    });
    refresh();
    const successText = finalCount === 3
      ? tr('warningIssuedLock', 'Выдано предупреждение 3/3. Аккаунт заблокирован на 5 дней.', 'Warning 3/3 issued. Account locked for 5 days.')
      : currentLang() === 'ru'
        ? 'Выдано предупреждений: ' + amount + '. Текущий счёт: ' + finalCount + '/3.'
        : 'Warnings issued: ' + amount + '. Current count: ' + finalCount + '/3.';
    return { message: successText };
  }

    async function removeWarnings(targetValue) {
    if (!cloudWarningsLoaded) return { error: currentLang() === 'ru' ? 'Подождите, пока загрузятся данные предупреждений из GitHub.' : 'Please wait while warnings load from GitHub.' };
    if (!hasWarningPermission('removeWarnings')) return { error: tx('У вас нет права снимать предупреждения.', 'You do not have permission to remove warnings.') };
    const target = targetFromInput(targetValue);
    if (!target) return { error: tr('warningTargetPlaceholder', 'Введите токен пользователя или Telegram ID.', 'Enter a user token or Telegram ID.') };

    // Снимать предупреждения с администраторов запрещено, в том числе с себя.
    const admin = currentAdmin();
    const adminsRegistry = typeof ADMINS !== 'undefined' && Array.isArray(ADMINS) ? ADMINS : [];
    const targetAdmin = adminsRegistry.find(item => {
      const tokens = [item.admin_token, item.adminToken, item.token].filter(Boolean).map(String);
      const telegramIds = [item.telegram_id, item.telegramId, item.admin_telegram_id, item.adminTelegramId, item.user_id, item.userId].filter(Boolean).map(String);
      return (target.token && tokens.includes(String(target.token))) ||
        (target.telegramId && telegramIds.includes(String(target.telegramId)));
    });
    const isSelf = (target.token && String(target.token) === String(admin?.admin_token || '')) ||
      (target.telegramId && String(target.telegramId) === currentTelegramId());
    const actorLevel = currentLevel();
    if (isSelf || (targetAdmin && !(actorLevel === 4 && Number(targetAdmin.admin_level) >= 1 && Number(targetAdmin.admin_level) <= 3))) {
      return { error: tr('warningDeniedRemoveAdminTarget', 'Снимать предупреждения можно только с пользователей; администратор 4-го уровня может снимать их только с администраторов 1-го, 2-го и 3-го уровней.', 'Warnings may only be removed from users; level 4 administrators may remove them only from level 1, 2, and 3 administrators.') };
    }
    if (targetAdmin && actorLevel === 4 && getAdminWarningDailyCount('removed') >= 4) {
      return { error: tr('warningAdminRemoveDailyLimit', 'Достигнут дневной лимит: можно снять наказание не более 4 раз за день.', 'Daily limit reached: no more than 4 admin punishments can be removed per day.') };
    }

    const rows = warnings().map(row => row && typeof row === 'object' ? JSON.parse(JSON.stringify(row)) : row);
    const originalRows = rows.map(row => row && typeof row === 'object' ? JSON.parse(JSON.stringify(row)) : row);
    const matched = rows.filter(row => targetMatches(row, target));
    const now = Date.now();
    const active = matched.filter(row => {
      const lockUntil = Date.parse(row.lockUntil || '');
      const removeAt = Date.parse(row.removeAt || '');
      return (Number.isFinite(lockUntil) && lockUntil > now) ||
        (Number.isFinite(removeAt) && removeAt > now) ||
        (!row.lockUntil && !row.removeAt);
    }).sort((a, b) => warningTime(b) - warningTime(a));
    const removed = active.slice(0, 1);
    if (!removed.length) return { error: tr('warningNoneForUser', 'У пользователя нет активных предупреждений.', 'The user has no active warnings.') };
    const removedWarning = removed[0];
    const remaining = rows.filter(row => !removed.includes(row));
    // Если снимается последнее предупреждение, которое вызвало блокировку 3/3,
    // убрать lock-метаданные с оставшихся предупреждений и вернуть им обычный срок.
    const unlock = !!removedWarning.lockUntil && Date.parse(removedWarning.lockUntil) > now;
    if (unlock) {
      remaining.forEach(row => {
        if (targetMatches(row, target) && row.lockUntil) {
          const issued = warningTime(row) || now;
          row.lockUntil = '';
          row.removeAt = new Date(issued + TWO_DAYS).toISOString();
        }
      });
    }
    try { await writeWarnings(remaining); } catch (error) { safeWrite(WARN_KEY, originalRows); return { error: (currentLang() === 'ru' ? 'Снятие предупреждения не сохранено в GitHub: ' : 'Warning removal was not saved to GitHub: ') + (error.message || error) }; }
    try { await saveWarningHistory('remove', removedWarning); }
    catch (historyError) { console.error('Не удалось записать снятие предупреждения в историю:', historyError); }
    if (targetAdmin && actorLevel === 4) recordAdminWarningDailyCount('removed');
    const details = {
      targetToken: target.token || '',
      targetTelegramId: target.telegramId || '',
      removedCount: 1,
      removedWarningIds: [removedWarning.id],
      reason: unlock ? 'Снятие последнего предупреждения и разблокировка аккаунта 3/3' : 'Ручное снятие одного последнего активного предупреждения'
    };
    logAdmin('warnings_removed', details);
    logUser(target, 'warnings_removed', {
      removedCount: 1,
      removedWarningIds: details.removedWarningIds,
      reason: details.reason,
      adminName: adminName(),
      adminNameHidden: adminNameHidden(),
      unlocked: unlock
    });
    refresh();
    const successText = unlock
      ? tr('warningRemovedUnlock', 'Последнее активное предупреждение снято. Блокировка 3/3 отменена.', 'The latest active warning was removed. The 3/3 lock has been lifted.')
      : tr('warningRemovedSuccess', 'Снято предупреждений: 1.', 'Warnings removed: 1.').replace(/\\{count\\}/g, '1');
    return { message: successText };
  }

  function openIssueWarningModal() {
    const lang = currentLang();
    if (!hasWarningPermission('issueWarnings')) return showMessage(tr('warningDeniedTitle', 'Недостаточно прав', 'Permission denied'), tx('У вас нет права выдавать предупреждения.', 'You do not have permission to issue warnings.'));
    openForm(tr('warningIssueButton', 'Выдать предупреждение (warn)', 'Issue warning (warn)'), body => {
      const controls = {
        target: field(body, tr('warningTargetLabel', 'Telegram ID или токен пользователя', 'Telegram ID or user token'), { placeholder: tr('warningTargetPlaceholder', 'Введите Telegram ID или токен', 'Enter Telegram ID or token'), required: true }),
        reason: field(body, tr('warningReasonLabel', 'Причина (необязательно)', 'Reason (optional)'), { multiline: true, placeholder: tr('warningReasonPlaceholder', 'Укажите причину, если необходимо', 'Enter a reason if needed'), rows: 3 })
      };
      if (currentLevel() >= 4) {
        const amountWrap = document.createElement('label');
        amountWrap.className = 'admin-create-field';
        amountWrap.style.cssText = 'display:grid;gap:6px;margin-bottom:10px;';
        const amountLabel = document.createElement('span');
        amountLabel.textContent = tx('Количество предупреждений', 'Number of warnings');
        amountLabel.style.fontWeight = '600';
        const amountSelect = document.createElement('select');
        amountSelect.style.cssText = 'width:100%;box-sizing:border-box;padding:0.75rem;border:1px solid rgba(128,128,128,.45);border-radius:10px;font:inherit;background:var(--card-bg, #111a2f);color:inherit;';
        [1, 2, 3].forEach(value => {
          const option = document.createElement('option');
          option.value = String(value);
          option.textContent = String(value);
          amountSelect.appendChild(option);
        });
        amountWrap.append(amountLabel, amountSelect);
        body.appendChild(amountWrap);
        controls.amount = amountSelect;
        const syncAmountOptions = () => {
          const target = targetFromInput(controls.target.value);
          const used = target ? warnings().filter(row => targetMatches(row, target)).length : 0;
          const remaining = Math.max(1, 3 - used);
          const selected = Number(amountSelect.value) || 1;
          amountSelect.replaceChildren();
          for (let value = 1; value <= remaining; value++) {
            const option = document.createElement('option');
            option.value = String(value);
            option.textContent = String(value);
            amountSelect.appendChild(option);
          }
          amountSelect.value = String(Math.min(selected, remaining));
        };
        controls.target.addEventListener('input', syncAmountOptions);
        controls.target.addEventListener('change', syncAmountOptions);
      }
      if (currentLevel() === 5) {
        const wrap = document.createElement('label');
        wrap.style.cssText = 'display:flex;align-items:center;gap:8px;margin:8px 0;';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = localStorage.getItem(WARN_HIDE_NAME_KEY) === 'true';
        checkbox.addEventListener('change', () => localStorage.setItem(WARN_HIDE_NAME_KEY, checkbox.checked ? 'true' : 'false'));
        const label = document.createElement('span');
        label.textContent = tr('warningHideName', 'Скрыть моё имя при выдаче предупреждения', 'Hide my name when issuing a warning');
        wrap.append(checkbox, label);
        body.appendChild(wrap);
        controls.hideName = checkbox;
      }
      return controls;
    }, async controls => {
      if (controls.hideName) localStorage.setItem(WARN_HIDE_NAME_KEY, controls.hideName.checked ? 'true' : 'false');
      return await issueWarning(controls.target.value, controls.reason.value, controls.amount ? Number(controls.amount.value) : 1);
    }, lang === 'ru' ? 'Выдать warn' : 'Issue warning');
  }

  function openRemoveWarningsModal() {
    if (!hasWarningPermission('removeWarnings')) return showMessage(tr('warningDeniedTitle', 'Недостаточно прав', 'Permission denied'), tx('У вас нет права снимать предупреждения.', 'You do not have permission to remove warnings.'));
    openForm(tr('warningRemoveButton', 'Снять предупреждения', 'Remove warnings'), body => ({
      target: field(body, tr('warningTargetLabel', 'Telegram ID или токен пользователя', 'Telegram ID or user token'), { placeholder: tr('warningTargetPlaceholder', 'Введите Telegram ID или токен', 'Enter Telegram ID or token'), required: true })
    }), controls => removeWarnings(controls.target.value), tr('warningRemoveButton', 'Снять предупреждения', 'Remove warnings'));
  }

  function dateFields(body) {
    const from = field(body, 'Дата начала', { type: 'date' });
    const to = field(body, 'Дата окончания', { type: 'date' });
    return { from, to };
  }
  const withinDates = (timestamp, from, to) => {
    const day = localDate(new Date(timestamp));
    return (!from || day >= from) && (!to || day <= to);
  };
  const formatLog = row => {
    const timestamp = formatDateTime(row.timestamp);
    return timestamp + '\n' + JSON.stringify(row, null, 2);
  };
  function openUserLogModal() {
    if (currentLevel() < 5) return showMessage('Недостаточно прав', 'Просмотр журналов пользователей доступен только администраторам 5-го уровня.');
    openForm('Смотреть лог пользователя', body => ({
      target: field(body, tx('Токен или Telegram ID пользователя', 'User token or Telegram ID'), { placeholder: tx('Введите токен или Telegram ID', 'Enter token or Telegram ID'), required: true }),
      ...dateFields(body)
    }), controls => {
      const target = targetFromInput(controls.target.value);
      if (!target) return { error: 'Введите токен или Telegram ID.' };
      logAdmin('user_log_viewed', { targetToken: target.token || '', targetTelegramId: target.telegramId || '' });
      const rows = readLogRows(USER_LOG_KEY).filter(row =>
        targetMatches(row, target) && withinDates(row.timestamp, controls.from.value, controls.to.value)
      );
      return { title: tx('Лог пользователя', 'User log'), message: rows.length
        ? rows.map(formatLog).join('\n\n────────────────────\n\n')
        : 'За выбранный период записей нет.' };
    }, 'Посмотреть логи');
  }
  function openAdminLogModal() {
    if (currentLevel() < 5) return showMessage('Недостаточно прав', 'Просмотр журнала администраторов доступен только администраторам 5-го уровня.');
    openForm('Смотреть лог администратора', body => ({
      target: field(body, tx('Токен или Telegram ID администратора', 'Administrator token or Telegram ID'), { placeholder: tx('Введите токен или Telegram ID', 'Enter token or Telegram ID'), required: true }),
      ...dateFields(body)
    }), controls => {
      const value = String(controls.target.value || '').trim();
      if (!value) return { error: 'Введите токен или Telegram ID администратора.' };
      logAdmin('admin_log_viewed', { details: { searchedAdmin: value } });
      const rows = readLogRows(ADMIN_LOG_KEY).filter(row =>
        (row.adminToken === value || row.adminTelegramId === value) &&
        withinDates(row.timestamp, controls.from.value, controls.to.value)
      );
      return { title: tx('Лог администратора', 'Administrator log'), message: rows.length
        ? rows.map(formatLog).join('\n\n────────────────────\n\n')
        : 'За выбранный период записей нет.' };
    }, 'Посмотреть логи');
  }
  // IP-address search is disabled.

  function recordAdminAction(action, details = {}) {
    logAdmin(action, details);
    const target = {
      token: details.targetToken || '',
      telegramId: details.targetTelegramId || ''
    };
    if (target.token || target.telegramId) {
      logUser(target, 'admin_action', {
        action,
        reason: details.reason || '',
        durationDays: details.durationDays == null ? null : details.durationDays,
        adId: details.adId || '',
        decision: details.decision || '',
        adminName: adminName(),
        adminNameHidden: adminNameHidden(),
        adminToken: actor().adminToken,
        adminTelegramId: actor().adminTelegramId,
        details
      });
    }
  }

  function recordPunishmentIssued(kind, targetValue, reason, durationDays, expiresAt) {
    const target = targetFromInput(targetValue) || {};
    const details = {
      targetToken: target.token || '',
      targetTelegramId: target.telegramId || '',
      targetIp: kind === 'ip_ban' ? String(targetValue || '') : '',
      reason: reason || 'Не указана',
      durationDays: durationDays == null ? null : durationDays,
      expiresAt: expiresAt || '',
      punishment: kind
    };
    recordAdminAction('punishment_issued', details);
    if (target.token || target.telegramId) {
      logUser(target, 'punishment_issued', {
        punishment: kind,
        reason: reason || 'Не указана',
        durationDays: durationDays == null ? null : durationDays,
        expiresAt: expiresAt || '',
        adminName: adminName(),
        adminNameHidden: adminNameHidden(),
        adminToken: actor().adminToken,
        adminTelegramId: actor().adminTelegramId
      });
    }
  }
  function recordPunishmentRemoved(kind, targetValue) {
    const target = targetFromInput(targetValue) || {};
    const details = {
      targetToken: target.token || '',
      targetTelegramId: target.telegramId || '',
      targetIp: kind === 'ip_ban' ? String(targetValue || '') : '',
      punishment: kind
    };
    recordAdminAction('punishment_removed', details);
    if (target.token || target.telegramId) {
      logUser(target, 'punishment_removed', {
        punishment: kind,
        adminName: adminName(),
        adminNameHidden: adminNameHidden(),
        adminToken: actor().adminToken,
        adminTelegramId: actor().adminTelegramId
      });
    }
  }

  function recordAdCreated(info = {}) {
    dailyAdKeys().forEach(key => localStorage.setItem(key, localDate()));
    logUser({ token: currentToken(), telegramId: currentTelegramId() }, 'ad_created', {
      adId: info.adId || '',
      platform: info.platform || '',
      createdAt: new Date().toISOString()
    });
    refresh();
  }


  let warningScreen = null;
  let warningScreenList = null;

  let warningRemovalCheckInProgress = false;
  let warningRemovalModalOpen = false;
  async function purchaseWarningRemoval(warningId) {
    if (warningRemovalCheckInProgress || warningRemovalModalOpen) return;
    warningRemovalCheckInProgress = true;
    try {
      const userToken = currentToken();
      const userTelegramId = currentTelegramId();
      if (!userToken && !userTelegramId) {
        showMessage(tx('Ошибка аккаунта', 'Account error'), tx('Не удалось определить ваш аккаунт Telegram.', 'Could not identify your Telegram account.'));
        return;
      }
      if (typeof updateCrystalsInGAS !== 'function' || typeof window.BuyAdRefreshCrystals !== 'function' || (typeof isGasDisabled === 'function' && isGasDisabled())) {
        showMessage(tx('Покупка недоступна', 'Purchase unavailable'), tx('Сервис кристаллов временно недоступен.', 'The crystal service is temporarily unavailable.'));
        return;
      }

      // Check balance first, immediately after click, before fetching warning records.
      const balance = await window.BuyAdRefreshCrystals().catch(() => null);
      if (balance === null || balance === undefined || !Number.isFinite(Number(balance))) {
        showMessage(tx('Ошибка проверки баланса', 'Balance check failed'), tx('Не удалось проверить баланс кристаллов. Попробуйте ещё раз.', 'Could not verify your crystal balance. Please try again.'));
        return;
      }
      if (Number(balance) < 250) {
        showMessage(tx('Недостаточно кристаллов', 'Not enough crystals'), tx('Для удаления предупреждения требуется 250💎.', 'Removing a warning costs 250💎.'));
        return;
      }

      const latest = await loadCloudWarnings();
      if (latest === null) {
        showMessage(tx('Ошибка загрузки', 'Load error'), tx('Не удалось загрузить предупреждения. Попробуйте позже.', 'Could not load warnings. Please try again later.'));
        return;
      }
      const confirmBody = tx('Удалить это предупреждение за 250💎? Действие необратимо.', 'Remove this warning for 250💎? This cannot be undone.');
      if (typeof openModal !== 'function') {
        if (!confirm(confirmBody)) return;
        await executeWarningRemoval(warningId);
        return;
      }
      warningRemovalModalOpen = true;
      openModal(tx('Удаление предупреждения', 'Remove warning'), confirmBody, [
        { text: tx('Отмена', 'Cancel'), class: 'btn--secondary', onClick: () => { warningRemovalModalOpen = false; } },
        { text: tx('Удалить предупреждение за 250💎', 'Remove warn for 250💎'), onClick: () => { warningRemovalModalOpen = false; executeWarningRemoval(warningId); } }
      ]);
    } finally {
      warningRemovalCheckInProgress = false;
    }
  }

  async function executeWarningRemoval(warningId) {
    const loader = document.createElement('div');
    loader.className = 'warning-removal-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.style.cssText = 'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.58);backdrop-filter:blur(3px);';
    const loaderPanel = document.createElement('div');
    loaderPanel.style.cssText = 'display:flex;align-items:center;gap:12px;padding:18px 22px;border-radius:16px;background:var(--card-bg, #20242b);color:var(--text-color, #fff);box-shadow:0 12px 40px rgba(0,0,0,.3);font:inherit;';
    loaderPanel.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span></span>';
    loaderPanel.querySelector('span').textContent = tx('Удаляем предупреждение…', 'Removing warning…');
    loader.appendChild(loaderPanel);
    document.body.appendChild(loader);
    try {
    const deducted = await updateCrystalsInGAS(250, false);
    if (!deducted) {
      showMessage(tx('Не удалось списать кристаллы', 'Could not deduct crystals'), tx('Кристаллы не списаны. Попробуйте ещё раз.', 'Crystals were not deducted. Please try again.'));
      return;
    }
    const latest = await loadCloudWarnings();
    const userToken = currentToken();
    const userTelegramId = currentTelegramId();
    const warning = latest && latest.find(row => String(row?.id || '') === String(warningId));
    const belongsToUser = warning && ((userTelegramId && String(warning.telegramId || '') === userTelegramId) || (userToken && String(warning.token || '') === userToken));
    if (!belongsToUser) {
      await updateCrystalsInGAS(250, true).catch(() => false);
      showMessage(tx('Предупреждение не найдено', 'Warning not found'), tx('Предупреждение уже удалено или не принадлежит вашему аккаунту. Списание отменено.', 'The warning was removed or does not belong to your account. The charge was refunded.'));
      renderWarningsScreen();
      return;
    }
    const rows = latest.filter(row => String(row?.id || '') !== String(warningId));
    try {
      await writeWarnings(rows);
      try { await saveWarningHistory('remove', warning, true); }
      catch (historyError) { console.error('Не удалось записать самостоятельное снятие предупреждения в историю:', historyError); }
      safeWriteCache(WARN_KEY, rows);
      refresh();
      renderWarningsScreen();
      await window.BuyAdRefreshCrystals().catch(() => {});
      showMessage(tx('Предупреждение удалено', 'Warning removed'), tx('Предупреждение успешно удалено. Списано 250 кристаллов.', 'Warning successfully removed. 250 crystals were charged.'));
      window.dispatchEvent(new CustomEvent('buyad:punishment-history-refresh'));
    } catch (error) {
      await updateCrystalsInGAS(250, true).catch(() => false);
      await window.BuyAdRefreshCrystals().catch(() => {});
      showMessage(tx('Ошибка удаления', 'Removal failed'), tx('Не удалось сохранить удаление предупреждения. Списанные кристаллы возвращены.', 'Could not save warning removal. The charged crystals were refunded.') + '\n' + (error?.message || String(error)));
    }
    } finally {
      loader.remove();
    }
  }

  function renderWarningsScreen() {
    if (!warningScreenList) return;
    const lang = currentLang();
    const rows = warningsFor(currentToken(), currentTelegramId());
    if (!rows.length) {
      warningScreenList.innerHTML = '<div class="card"><div class="hint">' + escapeHtml(tr('warningEmpty', 'Предупреждений нет.', 'No warnings.')) + '</div></div>';
      return;
    }
    warningScreenList.innerHTML = rows.map((row, index) => {
      const name = row.adminNameHidden || !row.adminName ? tr('adminNameHidden', 'Скрыто', 'Hidden') : row.adminName;
      return '<article class="card warning-entry">' +
        '<div class="card__title">' + escapeHtml(tr('warningCountLabel', 'Предупреждение', 'Warning')) + ' ' + (index + 1) + '/3</div>' +
        '<p>' + escapeHtml(tr('warningIssuedLabel', 'Выдано', 'Issued')) + ': ' + escapeHtml(formatDate(row.issuedAt)) + '</p>' +
        '<p>' + escapeHtml(tr('warningRemoveAtLabel', 'Снятие', 'Removal')) + ': ' + escapeHtml(formatDate(row.removeAt)) + '</p>' +
        '<p>' + escapeHtml(tr('warningReasonPrefix', 'Причина', 'Reason')) + ': ' + escapeHtml(row.reason || tr('warningNotSpecified', 'Не указана', 'Not specified')) + '</p>' +
        '<p>' + escapeHtml(tr('warningByLabel', 'Выдал', 'Issued by')) + ': ' + escapeHtml(name) + '</p>' +
        '<button type="button" class="btn btn--primary warning-remove-own" data-warning-id="' + escapeHtml(row.id || '') + '">' + escapeHtml(tx('Удалить предупреждение за 250💎', 'Remove warn for 250💎')) + '</button>' +
      '</article>';
    }).join('');
  }

  function createWarningScreen() {
    if (warningScreen || !document.querySelector('main')) return;
    warningScreen = document.createElement('section');
    warningScreen.id = 'screen-warnings';
    warningScreen.className = 'screen';
    warningScreen.hidden = true;
    warningScreen.innerHTML = '<div class="stack">' +
      '<div class="screen__head">' +
      '<button class="back-btn" id="back-from-warnings" type="button" aria-label="' + escapeHtml(tr('reviewBack', 'Назад', 'Back')) + '"><i class="fa-solid fa-arrow-left"></i></button>' +
      '<div class="screen__title" id="warning-screen-title">' + escapeHtml(tr('warningTitle', 'Список предупреждений', 'Warning list')) + '</div>' +
      '<button id="refresh-warning-list" class="btn btn--ghost" type="button" title="' + escapeHtml(tx('Обновить', 'Refresh')) + '"><i class="fa-solid fa-rotate"></i><span>' + escapeHtml(tx('Обновить', 'Refresh')) + '</span></button>' +
      '</div><div id="warning-list-content" class="stack-sm"></div></div>';
    document.querySelector('main').appendChild(warningScreen);
    warningScreenList = warningScreen.querySelector('#warning-list-content');
    warningScreenList.addEventListener('click', event => {
      const button = event.target.closest('.warning-remove-own');
      if (!button) return;
      event.preventDefault();
      event.stopPropagation();
      purchaseWarningRemoval(button.dataset.warningId).catch(error => {
        showMessage(tx('Ошибка удаления', 'Removal error'), error?.message || String(error));
      });
    });
    warningScreen.querySelector('#back-from-warnings').addEventListener('click', () => {
      document.querySelectorAll('.screen').forEach(item => { item.hidden = item.id !== 'screen-settings'; });
      if (typeof refreshBackButton === 'function') refreshBackButton();
    });
    warningScreen.querySelector('#refresh-warning-list').addEventListener('click', openWarningsScreen);
  }

  async function openWarningsScreen() {
    createWarningScreen();
    if (!warningScreen) return;
    document.querySelectorAll('.screen').forEach(item => { item.hidden = item !== warningScreen; });
    warningScreen.hidden = false;
    if (typeof setTelegramSettingsButtonVisible === 'function') setTelegramSettingsButtonVisible(false);
    if (window.Telegram?.WebApp?.SettingsButton) { try { window.Telegram.WebApp.SettingsButton.hide(); } catch (_) {} }
    if (warningScreenList) warningScreenList.innerHTML = '<div class="card"><div class="hint">' + escapeHtml(tx('Загрузка предупреждений…', 'Loading warnings…')) + '</div></div>';
    if (typeof refreshBackButton === 'function') refreshBackButton();
    const latest = await loadCloudWarnings();
    if (latest === null) {
      if (warningScreenList) warningScreenList.innerHTML = '<div class="card"><div class="hint">' + escapeHtml(tx('Не удалось загрузить список предупреждений. Попробуйте обновить.', 'Could not load warnings. Please try again.')) + '</div></div>';
      return;
    }
    renderWarningsScreen();
  }

  function applyLanguage(lang = currentLang()) {
    const dict = typeof i18n !== 'undefined' ? i18n[lang] : null;
    const setLabel = (id, key, ru, en) => {
      const el = document.querySelector('#' + id + ' .menu__text');
      if (el) el.textContent = (dict && dict[key]) || (lang === 'ru' ? ru : en);
    };
    const group = document.getElementById('warn-tools-group');
    if (group) group.textContent = (dict && dict.warningSection) || (lang === 'ru' ? 'Предупреждения' : 'Warnings');
    setLabel('warn-issue', 'warningIssueButton', 'Выдать предупреждение (warn)', 'Issue warning (warn)');
    setLabel('warn-remove', 'warningRemoveButton', 'Снять предупреждения', 'Remove warnings');
    const settingsNav = document.querySelector('#settings-nav-warnings .menu__text');
    if (settingsNav) settingsNav.textContent = (dict && dict.warningTitle) || (lang === 'ru' ? 'Список предупреждений' : 'Warning list');
    const back = document.getElementById('back-from-warnings');
    if (back) back.setAttribute('aria-label', (dict && dict.reviewBack) || (lang === 'ru' ? 'Назад' : 'Back'));
    const title = document.getElementById('warning-screen-title');
    if (title) title.textContent = (dict && dict.warningTitle) || (lang === 'ru' ? 'Список предупреждений' : 'Warning list');
    const refreshLabel = warningScreen?.querySelector('#refresh-warning-list span');
    if (refreshLabel) refreshLabel.textContent = lang === 'ru' ? 'Обновить' : 'Refresh';
    if (warningScreen && !warningScreen.hidden) renderWarningsScreen();
    window.BuyAdPunishmentHistory?.applyLanguage?.(lang);
  }

  function addAdminButtons() {
    const menu = document.querySelector('#screen-admin .menu');
    if (!menu || document.getElementById('warn-issue')) return;
    const group = document.createElement('div');
    group.className = 'menu__group';
    group.id = 'warn-tools-group';
    group.dataset.minLevel = '2';
    menu.appendChild(group);

    const makeButton = (id, text, iconName, onClick, minLevel) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = id;
      button.className = 'menu__item';
      button.innerHTML = '<span class="menu__icon"><i class="fa-solid ' + iconName + '"></i></span>' +
        '<span class="menu__text">' + escapeHtml(text) + '</span>' +
        '<span class="menu__chev"><i class="fa-solid fa-chevron-right"></i></span>';
      button.addEventListener('click', onClick);
      button.dataset.minLevel = String(minLevel);
      menu.appendChild(button);
      return button;
    };
    makeButton('warn-issue', 'Выдать предупреждение (warn)', 'fa-triangle-exclamation', openIssueWarningModal, 2);
    makeButton('warn-remove', 'Снять предупреждение', 'fa-circle-check', openRemoveWarningsModal, 2);
    applyLanguage();
  }

  function updateAdminButtonVisibility() {
    // Both warning actions are available from level 2 upwards.
    // Set each button explicitly so a stale data-min-level or hidden parent
    // cannot keep them hidden after the level is raised again.
    const canIssueWarnings = hasWarningPermission('issueWarnings');
    const canRemoveWarnings = hasWarningPermission('removeWarnings');
    const issue = document.getElementById('warn-issue');
    const remove = document.getElementById('warn-remove');
    const group = document.getElementById('warn-tools-group');
    if (issue) {
      issue.hidden = !canIssueWarnings;
      issue.removeAttribute('aria-hidden');
      issue.style.removeProperty('display');
    }
    if (remove) {
      remove.hidden = !canRemoveWarnings;
      remove.removeAttribute('aria-hidden');
      remove.style.removeProperty('display');
    }
    if (group) {
      group.hidden = !canIssueWarnings && !canRemoveWarnings;
      group.removeAttribute('aria-hidden');
      group.style.removeProperty('display');
    }
    // Keep unrelated level-gated elements governed by their own minimum.
    document.querySelectorAll('#screen-admin [data-min-level]').forEach(element => {
      if (element.id === 'warn-issue' || element.id === 'warn-remove' || element.id === 'warn-tools-group') return;
      element.hidden = level < Number(element.dataset.minLevel || 1);
    });
  }

  function install() {
    createWarningScreen();
    document.getElementById('settings-nav-warnings')?.addEventListener('click', () => {
      if (window.BuyAdPunishmentHistory && typeof window.BuyAdPunishmentHistory.open === 'function') {
        window.BuyAdPunishmentHistory.open('warnings');
      } else {
        openWarningsScreen();
      }
    });
    addAdminButtons();
    applyLanguage();
    updateAdminButtonVisibility();
    cleanupWarnings();
    refresh();
    // Load warnings directly as well: the admin2-config event may fire before this module subscribes.
    loadCloudWarnings();
  }

  window.addEventListener('buyad:main-menu-shown', () => {
    // Reload authoritative warning records whenever the user returns to the app menu.
    loadCloudWarnings().then(rows => {
      if (rows !== null) {
        refresh();
        renderWarningsScreen();
      } else {
        refresh(); // Keep cached restrictions active if the remote request fails.
      }
    });
    refresh();
    renderWarningsScreen();
  });
  window.addEventListener('buyad:user-warnings-updated', () => refresh());

  window.addEventListener('buyad:admin2-config-loaded', event => {
    const detail = event.detail || {};
    if (Array.isArray(detail.UserWarnings)) {
      safeWriteCache(WARN_KEY, detail.UserWarnings);
      cloudWarningsLoaded = true;
    }
    if (Array.isArray(detail.UserLogs)) {
      safeWriteCache(USER_LOG_KEY, detail.UserLogs);
      cloudUserLogsLoaded = true;
    }
    refresh();
  });

  document.addEventListener('click', event => {
    const rows = warningsFor(currentToken(), currentTelegramId());
    const platformRow = event.target.closest('.platform-row');
    const platformButton = event.target.closest('#platform-buttons .seg');
    const platformTarget = platformRow || platformButton;
    if (platformTarget && rows.length >= 1 && isWarningRestrictedPlatform(platformTarget.dataset.value || platformTarget.textContent)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showMessage(currentLang() === 'ru' ? 'Функция недоступна' : 'Feature unavailable', currentLang() === 'ru' ? 'Эта площадка заблокирована при наличии предупреждения.' : 'This platform is blocked while a warning is active.');
      return;
    }

    const button = event.target.closest('button,[role="button"]');
    if (!button) return;
    const lock = activeLock(rows);
    if (lock && !['btn-support', 'btn-blocked-rules', 'btn-copy-token-blocked', 'btn-copy-telegram-id-blocked', 'nav-warnings', 'nav-referral', 'blocked-warning-list', 'back-from-warnings'].includes(button.id) && !button.closest('#blocked-lang-buttons')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    const platformValue = button.dataset?.value || button.textContent || '';
    if (rows.length >= 1 && (
      String(platformValue).toLowerCase().includes("бот 'создать никнейм'") ||
      String(platformValue).toLowerCase().includes("канал 'создать никнейм'") ||
      String(platformValue).toLowerCase().includes("мини-приложение 'сгенерировать фото'")
    )) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showMessage('Функция недоступна', 'Эта площадка заблокирована при наличии предупреждения.');
      return;
    }
    const createAction = button.id === 'nav-create' || button.id === 'btn-create-ad';
    if (createAction && rows.length >= 2 && dailyAdUsed()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showMessage(currentLang() === 'ru' ? 'Лимит создания рекламы' : 'Ad creation limit', currentLang() === 'ru' ? 'При 2/3 предупреждениях можно создать только одну рекламу в день.' : 'With 2/3 warnings, you can create only one ad per day.');
      return;
    }

  }, true);

  window.BuyAdWarnings = {
    getActiveWarningCount: () => warningsFor(currentToken(), currentTelegramId()).length,
    isPlatformRestricted: value => warningsFor(currentToken(), currentTelegramId()).length >= 1 && isWarningRestrictedPlatform(value),
    isReferralDisabled: () => warningsFor(currentToken(), currentTelegramId()).length >= 1,
    isAccessLocked: () => !!activeLock(warningsFor(currentToken(), currentTelegramId())),
    canCreateAdToday: () => warningsFor(currentToken(), currentTelegramId()).length < 2 || !dailyAdUsed(),
    warningsFor,
    issueWarning,
    removeWarnings,
    refresh,
    updateAdminButtonVisibility,
    recordAdminAction,
    recordPunishmentIssued,
    recordPunishmentRemoved,
    recordAdCreated,
    recordIpHistory,
    cleanupWarnings,
    applyLanguage,
    openWarningsScreen,
    loadCloudWarnings,
    purchaseWarningRemoval
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
  setInterval(() => {
    cleanupWarnings();
    refresh();
    updateAdminButtonVisibility();
  }, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      cleanupWarnings();
      refresh();
      // Recheck the latest warning data when reopening the Mini App.
      loadCloudWarnings().then(() => refresh());
    }
  });
})();