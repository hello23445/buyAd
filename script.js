function buyAdUiText(ru, en) { return (localStorage.getItem('lang') || 'ru') === 'ru' ? ru : en; }
function buyAdUiTranslate(message) {
  if (message == null) return message;
  const value = String(message);
  const pairs = [["Заблокировать пользователя по токену","Ban user by token"],["Разблокировать пользователя по токену","Unban user by token"],["Причина блокировки (необязательно)","Reason for block (optional)"],["Причина блокировки (обязательно)","Reason for block (required)"],["Причина блокировки","Block reason"],["Введите причину блокировки","Enter the reason for the block"],["Срок блокировки","Ban duration"],["Скрывать моё имя при блокировке","Hide my name when blocking"],["Скрывать имя при блокировке","Hide my name when blocking"],["Забанить пользователя по его IP-адресу","Ban user by IP address"],["Заблокировать пользователя по его IP-адресу","Ban user by IP address"],["Разбанить пользователя по его IP-адресу","Unban user by IP address"],["Разблокировать пользователя по его IP-адресу","Unban user by IP address"],["Забанить пользователя по его Telegram ID","Ban user by Telegram ID"],["Заблокировать пользователя по его Telegram ID","Ban user by Telegram ID"],["Разбанить пользователя по его Telegram ID","Unban user by Telegram ID"],["Разблокировать пользователя по его Telegram ID","Unban user by Telegram ID"],["Введите IP-адрес пользователя","Enter user IP address"],["Введите Telegram ID пользователя","Enter user Telegram ID"],["Введите токен пользователя","Enter user token"],["Запретить","Block"],["Запретить создание рекламы?","Disable ad creation?"],["Создание рекламы будет отключено для всех пользователей.","Ad creation will be disabled for all users."],["Отправить","Submit"],["Отмена","Cancel"],["Подтвердить","Confirm"],["Сохранить изменения","Save changes"],["Сохранить","Save"],["Удалить админа","Delete administrator"],["Удалить","Delete"],["Создать администратора","Create administrator"],["Закрыть","Close"],["Продолжить","Continue"],["Да","Yes"],["Нет","No"],["Выбрать","Select"],["Назад","Back"],["Управлять списком администраторов может только главный администратор 5-го уровня.","Only the level 5 chief administrator can manage the administrator list."],["В списке должен оставаться хотя бы один администратор.","At least one administrator must remain in the list."],["У каждого администратора должен быть уникальный непустой токен.","Each administrator must have a unique, non-empty token."],["Уровень администратора должен быть от 1 до 5.","Administrator level must be between 1 and 5."],["Не удалось получить разрешение на сохранение администраторов.","Could not obtain permission to save administrators."],["Не удалось прочитать список администраторов: ","Could not read administrator list: "],["Не удалось определить список ADMINS в admin.js.","Could not locate the ADMINS list in admin.js."],["GitHub не сохранил список администраторов: ","GitHub did not save the administrator list: "],["Не удалось загрузить публичные настройки: HTTP ","Could not load public settings: HTTP "],["Не удалось получить разрешение GitHub.","Could not obtain GitHub permission."],["Не удалось прочитать файл причин отказа в GitHub.","Could not read rejection reasons file from GitHub."],["Не удалось сохранить причину отказа в GitHub: ","Could not save rejection reason to GitHub: "],["Файл причин отказа изменился одновременно. Повторите отклонение рекламы.","The rejection reasons file changed concurrently. Please retry."],["Ошибка получения токена","Token retrieval error"],["Не удалось определить IP-адрес.","Could not detect IP address."],["Последний параметр должен быть no или yes.","The last parameter must be no or yes."],["Скрывать имя при блокировке может только администратор 5-го уровня с соответствующим правом.","Only a level 5 administrator with the required permission can hide their name when blocking."],["Срок должен быть целым числом от 1 до 60 или -1 для бессрочной блокировки.","Duration must be a whole number from 1 to 60, or -1 for a permanent block."],["Сервис киков ещё не подключён. Сначала разверните google-apps-script/kick/Code.gs и укажите GAS_KICK_URL в kick-config.js.","The disconnect service is not configured. Deploy google-apps-script/kick/Code.gs and set GAS_KICK_URL in kick-config.js first."],["Команды доступны только администраторам.","Commands are available to administrators only."],["Укажите корректный Telegram ID или токен пользователя.","Enter a valid Telegram ID or user token."],["GAS не подтвердил отключение пользователя.","GAS did not confirm user disconnection."],["GAS не подтвердил массовое отключение.","GAS did not confirm bulk disconnection."],["Укажите Telegram ID, токен или корректный IP-адрес.","Enter a Telegram ID, token, or valid IP address."],["GAS не подтвердил создание перезапуска.","GAS did not confirm creating the restart."],["Соответствующий раздел недоступен для вашего уровня прав.","This section is unavailable for your permission level."],["Добавлять администраторов может только главный администратор 5-го уровня.","Only the level 5 chief administrator can add administrators."],["Изменять администраторов может только главный администратор 5-го уровня.","Only the level 5 chief administrator can edit administrators."],["Удалять администраторов может только главный администратор 5-го уровня.","Only the level 5 chief administrator can delete administrators."],["Такой токен уже используется.","This token is already in use."],["Администратор с таким именем или токеном не найден.","Administrator with that name or token was not found."],["В реестре должен остаться хотя бы один администратор.","At least one administrator must remain in the registry."],["Укажите корректный IPv4 или IPv6 адрес.","Enter a valid IPv4 or IPv6 address."],["Telegram ID должен содержать только цифры.","Telegram ID must contain digits only."],["Тип идентификатора должен быть 1, 2 или 3.","Identifier type must be 1, 2, or 3."],["Модуль реферальной системы не загружен.","Referral system module is not loaded."],["Укажите корректный Telegram ID или токен пользователя.","Enter a valid Telegram ID or user token."],["Время показа должно быть целым числом от 1 до 86400 секунд.","Display duration must be an integer from 1 to 86400 seconds."],["Сервер не подтвердил отправку уведомления.","Server did not confirm sending the notification."],["Команда /app доступна только администраторам 4-го и 5-го уровня.","The /app command is available only to level 4 and 5 administrators."],["Модуль реферальной системы не загружен; остальные настройки уже могли сохраниться.","Referral system module is not loaded; other settings may already have been saved."],["Просмотр статистики доступен администраторам с соответствующим правом.","User statistics are available only to administrators with the required permission."],["Раздел статистики ещё не загружен.","Statistics section is not loaded yet."],["Просмотр списка наказаний доступен администраторам с соответствующим правом.","Punishment history is available only to administrators with the required permission."],["Профиль пользователя не найден в статистике. Проверьте Telegram ID или токен.","User profile not found in statistics. Check Telegram ID or token."],["Не удалось получить GitHub API token","Could not obtain GitHub API token"],["GitHub API token отсутствует","GitHub API token is missing"],["Не удалось сохранить ","Could not save "],["Данные предупреждений ещё не загружены из GitHub.","Warning data has not loaded from GitHub yet."],["Журнал пользователей ещё не загружен из GitHub.","User log has not loaded from GitHub yet."],["В admin2.js не найден массив ","Array not found in admin2.js: "],["Файл admin2.js постоянно меняется; не удалось сохранить данные после 3 попыток.","admin2.js keeps changing; failed to save after 3 attempts."],["Supabase ещё не настроен.","Supabase is not configured yet."],["Ошибка Supabase: ","Supabase error: "],["Введите IP-адрес.","Enter an IP address."],["Поиск…","Searching…"],["Найдено аккаунтов: ","Accounts found: "],["Совпадений не найдено.","No matches found."],["Не удалось выполнить поиск.","Search failed."],["Проверка заголовков…","Checking headers…"],["Не удалось выполнить диагностику.","Diagnostics failed."],["Не удалось прочитать буфер обмена. Разрешите доступ или вставьте адрес вручную.","Could not read clipboard. Allow access or paste the address manually."],["Нажмите «Запустить проверку».","Tap ‘Run diagnostics’."],["За последние два месяца наказаний с зафиксированной датой нет.","No punishments with recorded dates in the last two months."],["Токены ещё не попали в архив.","Tokens have not been archived yet."],["Не удалось получить статистику.","Could not retrieve statistics."],["Не удалось скопировать значение.","Could not copy value."]];
  const lang = localStorage.getItem('lang') || 'ru';
  for (const [ru, en] of pairs) {
    if (lang === 'en' && value === ru) return en;
    if (lang === 'ru' && value === en) return ru;
    if (lang === 'en' && value.startsWith(ru)) return en + value.slice(ru.length);
    if (lang === 'ru' && value.startsWith(en)) return ru + value.slice(en.length);
  }
  return value;
}
if (!window.__buyAdAlertTranslationInstalled) {
  window.__buyAdAlertTranslationInstalled = true;
  const originalAlert = window.alert.bind(window);
  window.alert = message => originalAlert(buyAdUiTranslate(message));
}
﻿// script.js 
/* ========== TELEGRAM ========== */
const tg = window.Telegram?.WebApp;
// Consent stays disabled until the main app has completed startup and access checks.
window.__buyAdConsentAccessAllowed = false;
let isRulesModalOpen = false;
if (tg) {
  tg.ready();
  tg.expand();

  function setTelegramBackButtonVisible(visible) {
    if (!tg?.BackButton) return;
    try {
      if (visible) {
        tg.BackButton.show();
      } else {
        tg.BackButton.hide();
      }
    } catch (e) {
      console.warn('Failed to toggle Telegram BackButton:', e);
    }
  }

  function setTelegramSettingsButtonVisible(visible) {
    if (!tg?.SettingsButton) return;
    try {
      if (visible) {
        tg.SettingsButton.show();
      } else {
        tg.SettingsButton.hide();
      }
    } catch (e) {
      console.warn('Failed to toggle Telegram SettingsButton:', e);
    }
  }
  
  // Восстанавливаем fullscreen состояние при загрузке
  (function() {
    try {
      const APP_SIZE_LS = 'appSize';
      const savedSize = localStorage.getItem(APP_SIZE_LS);
      const isiPhone = /iPhone/i.test(navigator.userAgent);
      
      if (savedSize === 'fullscreen') {
        // Пытаемся включить fullscreen
        if (typeof tg.requestFullscreen === 'function') {
          tg.requestFullscreen();
        } else if (typeof tg.web_app_request_fullscreen === 'function') {
          tg.web_app_request_fullscreen();
        } else if (typeof tg.request_fullscreen === 'function') {
          tg.request_fullscreen();
        }
        // Добавляем класс для iPhone
        if (isiPhone) document.body.classList.add('iphone-fullscreen');
      }
    } catch (e) {
      console.warn('Failed to restore fullscreen state:', e);
    }
  })();
  
  // Включаем подтверждение при закрытии приложения
  tg.enableClosingConfirmation();
  // Не показываем Telegram SettingsButton во время загрузки или поверх любого диалога.
  const syncTelegramSettingsButton = () => {
    // Only visible overlay containers count as dialogs. A nested [role="dialog"]
    // without its own hidden attribute must not keep SettingsButton hidden forever.
    const dialogOpen = !!document.querySelector('.modal-overlay:not([hidden]), .ip-consent-overlay:not([hidden])');
    const settingsScreenVisible = $('screen-settings') && !$('screen-settings').hidden;
    const warningsScreenVisible = $('screen-warnings') && !$('screen-warnings').hidden;
    const preloader = $('preloader');
    const loading = !!preloader && !preloader.hidden && getComputedStyle(preloader).display !== 'none';
    if (dialogOpen || settingsScreenVisible || warningsScreenVisible || loading) setTelegramSettingsButtonVisible(false);
    else if (window.__buyAdSettingsButtonReady) setTelegramSettingsButtonVisible(true);
  };
  new MutationObserver(syncTelegramSettingsButton).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class', 'style']
  });
  // Show SettingsButton once the app's settings entry is available.
  if (tg.SettingsButton) {
    setTelegramSettingsButtonVisible(false);
    const SETTINGS_BUTTON_DELAY = 15000;
    window.__buyAdSettingsButtonReady = false;
    window.__buyAdSettingsButtonTimer = setTimeout(() => {
      window.__buyAdSettingsButtonReady = true;
      syncTelegramSettingsButton();
    }, SETTINGS_BUTTON_DELAY);
  }
  // Обработчик клика на кнопку Settings
  if (tg.SettingsButton) {
    tg.SettingsButton.onClick(() => {
      previousScreen = document.querySelector('.screen:not([hidden])')?.id || 'screen-main';
      hideAllScreens();
      if ($('btn-open-settings')) {
        $('btn-open-settings').disabled = true;
      }
      setTelegramSettingsButtonVisible(false);
      show($('screen-settings'));
      initTokenDisplay();
      initTelegramIdDisplay();
      initSettingsScreen();
    });
  }
  
  // Telegram BackButton handler
  if (tg.BackButton) {
    tg.BackButton.onClick(() => {
      if (isRulesModalOpen) {
        closeModal();
        return;
      }

      if (isAdminRestrictionActive('user_joke')) {
        openRandomJokeDestination(document.querySelector('.screen:not([hidden])')?.id || 'screen-main');
        return;
      }
      const currentScreen = document.querySelector('.screen:not([hidden])')?.id || 'screen-main';
      
      if (currentScreen === 'screen-punishment-history' && window.BuyAdPunishmentHistory) {
        window.BuyAdPunishmentHistory.close();
        return;
      }

      if (currentScreen === 'screen-create' && document.getElementById('back-from-create')) {
        document.getElementById('back-from-create').click();
      } else if (currentScreen === 'screen-myads' && document.getElementById('back-from-myads')) {
        document.getElementById('back-from-myads').click();
      } else if (currentScreen === 'screen-ad-statistics' && document.getElementById('back-from-ad-statistics')) {
        document.getElementById('back-from-ad-statistics').click();
      } else if (currentScreen === 'screen-crystals' && document.getElementById('back-from-crystals')) {
        document.getElementById('back-from-crystals').click();
      } else if (currentScreen === 'screen-referrals' && document.getElementById('back-from-referrals')) {
        document.getElementById('back-from-referrals').click();
      } else if (currentScreen === 'screen-admin' && document.getElementById('back-from-admin')) {
        document.getElementById('back-from-admin').click();
      } else if (currentScreen === 'screen-restricted-users' && document.getElementById('back-from-restricted-users')) {
        document.getElementById('back-from-restricted-users').click();
      } else if (currentScreen === 'screen-ip-history-search' && document.getElementById('back-from-ip-history-search')) {
        document.getElementById('back-from-ip-history-search').click();
      } else if (currentScreen === 'screen-review-ads' && document.getElementById('back-from-review-ads')) {
        document.getElementById('back-from-review-ads').click();
      } else if (currentScreen === 'screen-warnings' && document.getElementById('back-from-warnings')) {
        document.getElementById('back-from-warnings').click();
      } else if (currentScreen === 'screen-user-statistics' && document.getElementById('back-from-user-statistics')) {
        document.getElementById('back-from-user-statistics').click();
      } else if (currentScreen === 'screen-settings' && document.getElementById('back-from-settings')) {
        document.getElementById('back-from-settings').click();
      }
    });
  }
}

/* ========== HELPERS ========== */
const $ = id => document.getElementById(id);
function refreshBackButton() {
  if (!tg?.BackButton) return;

  const currentScreen = document.querySelector('.screen:not([hidden])')?.id || 'screen-main';
  const shouldShow = isRulesModalOpen || [
    'screen-create',
    'screen-myads',
    'screen-ad-statistics',
    'screen-crystals',
    'screen-referrals',
    'screen-admin',
    'screen-restricted-users',
    'screen-ip-history-search',
    'screen-settings',
    'screen-review-ads',
    'screen-warnings',
    'screen-user-statistics',
    'screen-punishment-history'
  ].includes(currentScreen);

  if (shouldShow) {
    tg.BackButton.show();
  } else {
    tg.BackButton.hide();
  }
}
function show(el) { 
  if (!el) return; 
  try { 
    el.hidden = false;
    refreshBackButton();
  } catch (e) { /* ignore */ } 
}
function hide(el) { if (!el) return; try { el.hidden = true; } catch (e) { /* ignore */ } }
function showPreloader() {
  const preloaderText = $('preloader')?.querySelector('.preloader__text');
  if (preloaderText) {
    preloaderText.textContent = window.__buyAdStartupInProgress
      ? buyAdUiText('Идёт инициализация приложения - это займет пару минут…', 'The app is initializing - this may take a couple of minutes')
      : buyAdUiText('Загрузка…', 'Loading…');
  }
  if (!document.body.classList.contains('preloader-scroll-locked')) { window.__buyAdPreloaderScrollY = window.scrollY || 0; document.body.classList.add('preloader-scroll-locked'); }
  if (tg?.SettingsButton) setTelegramSettingsButtonVisible(false);
  show($('preloader')); 
  if (tg?.BackButton) {
    tg.BackButton.hide();
  }
  // Отключаем кнопку кристаллов во время загрузки
  $('nav-crystals').disabled = true;
  $('nav-crystals').style.pointerEvents = 'none';
}
function hidePreloader() {
  // During startup, nested checks must not hide the initial overlay prematurely.
  if (window.__buyAdStartupInProgress) return;
  hide($('preloader'));
  document.body.classList.remove('preloader-scroll-locked'); window.scrollTo(0, Number(window.__buyAdPreloaderScrollY || 0)); 
  refreshBackButton();
  // Включаем кнопку кристаллов после загрузки
  const crystalsBlocked = $('nav-crystals')?.dataset.blockedAccessDisabled === 'true';
  $('nav-crystals').disabled = !!crystalsBlocked;
  $('nav-crystals').style.pointerEvents = crystalsBlocked ? 'none' : '';
}
let modalOnCloseCallback = null;
function rand(len) {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let s = '';
  for (let i = 0; i < len; i++) {
    s += chars[Math.floor(Math.random() * chars.length)];
  }
  return s;
}

// Russian plural form helper (legacy)
function getRussianPlural(num) {
  const ones = num % 10;
  const tens = Math.floor((num % 100) / 10);
  if (tens === 1) return 'человек';
  if (ones === 1) return 'человек';
  if (ones >= 2 && ones <= 4) return 'человека';
  return 'человек';
}

// Universal pluralization using translation keys
function pluralPeople(num) {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (lang === 'ru') {
    return getRussianPlural(num);
  }
  const singular = i18n[lang]?.personSingular || 'person';
  const plural = i18n[lang]?.personPlural || 'people';
  return num === 1 ? singular : plural;
}

function pluralClicks(num, lang = localStorage.getItem(LS.lang) || 'ru') {
  if (lang !== 'ru') return num === 1 ? i18n[lang].clickOnce : i18n[lang].clickMany;
  const ones = num % 10;
  const tens = Math.floor((num % 100) / 10);
  if (tens === 1 || ones === 0 || ones >= 5) return i18n[lang].clickMany;
  if (ones === 1) return i18n[lang].clickOnce;
  return i18n[lang].clickFew;
}

// Format number with spaces as thousand separator
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/* ========== MODAL ========== */
function openModal(title, body, actions = [], opts = {}) {
  if (!$('modal-overlay') || $('modal-overlay').hidden) { window.__buyAdModalScrollY = window.scrollY || 0; document.body.classList.add('modal-scroll-locked'); }
  $('modal-title').textContent = buyAdUiTranslate(title);
  const modalBody = $('modal-body');
  if (modalBody) modalBody.innerHTML = '';
  if (typeof body === 'string') {
    if (modalBody) modalBody.textContent = buyAdUiTranslate(body);
  } else {
    if (modalBody) modalBody.appendChild(body);
  }
  const actionsBox = $('modal-actions');
  if (actionsBox) actionsBox.innerHTML = '';
  actions.forEach(a => {
    const b = document.createElement('button');
    b.className = a.class || 'btn btn--primary';
    b.textContent = buyAdUiTranslate(a.text);
    b.disabled = a.disabled || false;
    b.onclick = () => {
      try {
        if (a.onClick) a.onClick();
      } finally {
        // prevent close handler from running again when action already handled
        modalOnCloseCallback = null;
        closeModal();
      }
    };
    if (actionsBox) actionsBox.appendChild(b);
  });
  // Hide Telegram SettingsButton while any app modal is open.
  if (tg?.SettingsButton) setTelegramSettingsButtonVisible(false);
  // set optional on-close callback (for close icon behavior)
  modalOnCloseCallback = opts.onClose || null;
  show($('modal-overlay'));
}
function closeModal() {
  // if there's a special on-close callback, call it
  if (modalOnCloseCallback) {
    try { modalOnCloseCallback(); } catch (e) { /* ignore */ }
    modalOnCloseCallback = null;
  }
  hide($('modal-overlay'));
  if (!document.querySelector('.modal-overlay:not([hidden])')) { document.body.classList.remove('modal-scroll-locked'); window.scrollTo(0, Number(window.__buyAdModalScrollY || 0)); }
  if (tg?.SettingsButton) {
    const settingsScreenVisible = $('screen-settings') && !$('screen-settings').hidden;
    const warningsScreenVisible = $('screen-warnings') && !$('screen-warnings').hidden;
    if (!settingsScreenVisible && !warningsScreenVisible && window.__buyAdSettingsButtonTimer) {
      setTelegramSettingsButtonVisible(true);
    }
  }
}
$('modal-close').onclick = closeModal;

function confirmAdminMenuAction(title, body, confirmText = 'Подтвердить', danger = true) {
  return new Promise(resolve => {
    openModal(title, body, [
      { text: 'Отмена', class: 'btn btn--ghost', onClick: () => resolve(false) },
      { text: confirmText, class: danger ? 'btn btn--danger' : 'btn btn--primary', onClick: () => resolve(true) }
    ]);
  });
}

function formatPunishmentDuration(entry, lang) {
  if (!entry || typeof entry !== 'object' || !entry.expiresAt) {
    return lang === 'ru' ? 'навсегда' : 'permanently';
  }
  const expiresAt = Date.parse(entry.expiresAt);
  if (!Number.isFinite(expiresAt)) return lang === 'ru' ? 'навсегда' : 'permanently';
  const remaining = Math.max(0, expiresAt - Date.now());
  const days = Math.ceil(remaining / 86400000);
  return lang === 'ru' ? 'на ' + days + ' ' + (days === 1 ? 'день' : [2,3,4].includes(days) ? 'дня' : 'дней') : 'for ' + days + (days === 1 ? ' day' : ' days');
}
function showFeatureBlockedModal(type) {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const i18nLang = i18n[lang] || i18n.ru;
  const title = i18nLang.attentionTitle || buyAdUiText('Внимание', 'Attention');
  let body = type === 'edit'
    ? (i18nLang.editDisabled || 'Возможность редактировать рекламу временно отключена.')
    : (i18nLang.createDisabled || 'Возможность создавать рекламу временно отключена.');
  const entry = findCreateRestrictionEntry();
  if (entry) {
    const durationText = formatPunishmentDuration(entry, lang);
    body += lang === 'ru'
      ? '\n\nСрок ограничения: ' + durationText + '.'
      : '\n\nRestriction duration: ' + durationText + '.';
    const reason = entry && typeof entry === 'object' ? String(entry.reason || '').trim() : '';
    if (reason) body += lang === 'ru' ? '\nПричина: ' + reason : '\nReason: ' + reason;
    const adminName = entry && typeof entry === 'object' ? String(entry.adminName || '').trim() : '';
    const nameHidden = entry && typeof entry === 'object' && entry.adminNameHidden === true;
    if (adminName && !nameHidden) body += lang === 'ru' ? '\nАдминистратор: ' + adminName : '\nAdministrator: ' + adminName;
  }
  const okText = i18nLang.ok || i18nLang.yes || 'ОК';
  openModal(title, body, [{ text: okText, class: 'btn btn--primary', onClick: () => {} }]);
}

function openSupportChat() {
  const url = 'https://t.me/Clickerstart_bot';
  const webApp = window.Telegram?.WebApp;
  if (webApp && typeof webApp.openTelegramLink === 'function') {
    webApp.openTelegramLink(url);
  } else if (webApp && typeof webApp.openLink === 'function') {
    webApp.openLink(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

async function copyTextCompat(value) {
  const text = String(value == null ? '' : value);
  if (!text) throw new Error('Nothing to copy');
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch (_) {}
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  area.style.pointerEvents = 'none';
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, area.value.length);
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (_) {}
  area.remove();
  if (!copied) throw new Error('Clipboard copy failed');
}

function updateBlockedTelegramId(telegramId = String(tg?.initDataUnsafe?.user?.id || '')) {
  const idEl = $('blocked-telegram-id-value');
  const label = $('blocked-telegram-id-label');
  const copyButton = $('btn-copy-telegram-id-blocked');
  if (!idEl) return;
  const value = String(telegramId || '—');
  const lang = localStorage.getItem(LS.lang) || 'ru';
  idEl.textContent = value;
  if (label) label.textContent = lang === 'ru' ? 'Telegram ID пользователя' : 'User Telegram ID';
  if (copyButton) copyButton.onclick = () => {
    copyTextCompat(value).then(() => {
      const span = copyButton.querySelector('span');
      if (span) {
        const oldText = span.textContent;
        span.textContent = i18n[lang]?.copied || (lang === 'ru' ? 'Скопировано' : 'Copied');
        setTimeout(() => { span.textContent = oldText; }, 3000);
      }
    }).catch(() => openModal(i18n[lang]?.failedToCopy || (lang === 'ru' ? 'Не удалось скопировать.' : 'Could not copy.'), ''));
  };
}

/* ========== STORAGE ========== */
const LS = {
  lang: 'lang',
  token: 'get_UserToken',
  theme: 'theme'
};

const ADMIN2_PATH = './admin2.js';

const ADMIN_LEVEL_LOCAL_KEY = 'buyAdsAdminLocalLevel';
const ADMIN_DAILY_ACTIONS_KEY = 'buyAdsAdminDailyActions';
const ADMIN_PERMISSION_MIN_LEVEL = {
  reviewAds: 1,
  viewRestricted: 2,
  viewUserStatistics: 2,
  banToken: 2,
  unban: 2,
  unbanTelegramId: 3,
  unbanIp: 4,
  restrictAds: 2,
  banTelegramId: 3,
  banIp: 4,
  globalCreateToggle: 4,
  manageAdmins: 5,
  changeOwnLevelLocally: 5,
  hideNameOnRejection: 5,
  hideNameOnBan: 5,
  viewOwnIp: 4,
  kickUser: 2,
  issueWarnings: 2,
  removeWarnings: 2
};
const ADMIN_PERMISSION_LABELS = {
  reviewAds: 'Проверка рекламы',
  viewRestricted: 'Просмотр списка ограниченных пользователей',
  viewUserStatistics: 'Просмотр статистики пользователей',
  banToken: 'Блокировка пользователя по токену',
  unban: 'Разблокировка пользователя по токену',
  unbanTelegramId: 'Разблокировка по Telegram ID',
  unbanIp: 'Разблокировка по IP-адресу',
  restrictAds: 'Запрет создания и редактирования рекламы',
  banTelegramId: 'Блокировка по Telegram ID',
  banIp: 'Блокировка по IP-адресу',
  globalCreateToggle: 'Управление приложением, рекламой, GAS и платежами',
  manageAdmins: 'Управление администраторами',
  changeOwnLevelLocally: 'Локальное изменение своего уровня',
  hideNameOnRejection: 'Скрывать имя при отклонении рекламы',
  hideNameOnBan: 'Скрывать имя при блокировке',
  viewOwnIp: 'Просмотр своих IP-адресов',
  kickUser: 'Отключение пользователей от приложения',
  issueWarnings: 'Выдача предупреждений пользователям',
  removeWarnings: 'Снятие предупреждений с пользователей'
};
function translateAdminPermissionLabel(labelText) {
  const translations = {
    'Проверка рекламы': 'Ad review',
    'Просмотр списка ограниченных пользователей': 'View restricted users',
    'Просмотр статистики пользователей': 'View user statistics',
    'Блокировка пользователя по токену': 'Ban user by token',
    'Разблокировка пользователя по токену': 'Unban user by token',
    'Разблокировка по Telegram ID': 'Unban by Telegram ID',
    'Разблокировка по IP-адресу': 'Unban by IP address',
    'Запрет создания и редактирования рекламы': 'Prevent creating and editing ads',
    'Блокировка по Telegram ID': 'Ban by Telegram ID',
    'Блокировка по IP-адресу': 'Ban by IP address',
    'Управление приложением, рекламой, GAS и платежами': 'Manage app, ads, GAS, and payments',
    'Управление администраторами': 'Manage administrators',
    'Локальное изменение своего уровня': 'Locally change own level',
    'Скрывать имя при отклонении рекламы': 'Hide name when rejecting ads',
    'Скрывать имя при блокировке': 'Hide name when banning',
    'Просмотр своих IP-адресов': 'View own IP addresses',
    'Отключение пользователей от приложения': 'Disconnect users from the app',
    'Выдача предупреждений пользователям': 'Issue warnings to users',
    'Снятие предупреждений с пользователей': 'Remove warnings from users'
  };
  return buyAdUiText(labelText, translations[labelText] || labelText);
}

function getDefaultAdminPermissions(level) {
  return Object.fromEntries(Object.entries(ADMIN_PERMISSION_MIN_LEVEL).map(([permission, minLevel]) => [permission, Number(level) >= minLevel]));
}
function getBaseAdminByToken(token = localStorage.getItem(LS.token) || '') {
  return (typeof ADMINS !== 'undefined' ? ADMINS : []).find(item => item.admin_token === token) || null;
}
function getCurrentAdmin() {
  const token = localStorage.getItem(LS.token) || '';
  const admin = getBaseAdminByToken(token);
  if (!admin) return null;
  const copy = { ...admin, permissions: { ...(admin.permissions || {}) } };
  if (Number(admin.admin_level) === 5) {
    const localLevel = Number(localStorage.getItem(ADMIN_LEVEL_LOCAL_KEY));
    if ([1, 2, 3, 4, 5].includes(localLevel)) copy.admin_level = localLevel;
  }
  return copy;
}
function adminHasPermission(permission) {
  const admin = getCurrentAdmin();
  if (!admin) return false;
  // Просмотр собственного IP безусловно доступен администраторам 4-го и 5-го уровня.
  if (permission === 'viewOwnIp') return Number(admin.admin_level) >= 4;
  const isExplicit = Object.prototype.hasOwnProperty.call(admin.permissions || {}, permission);
  if (isExplicit && admin.permissions[permission] === false) return false;

  // У исходного администратора 5-го уровня локальная смена уровня остаётся режимом предпросмотра.
  // Для новых администраторов индивидуальные чекбоксы являются действующими разрешениями.
  const baseAdmin = getBaseAdminByToken();
  const storedLevel = Number(localStorage.getItem(ADMIN_LEVEL_LOCAL_KEY));
  const isRootLevelPreview = Number(baseAdmin?.admin_level) === 5 && [1, 2, 3, 4, 5].includes(storedLevel) && storedLevel !== 5;
  if (admin.custom_permissions === true && isExplicit && !isRootLevelPreview) {
    return admin.permissions[permission] === true;
  }

  const level = Number(admin.admin_level);
  const minLevel = ADMIN_PERMISSION_MIN_LEVEL;
  return !minLevel[permission] || level >= minLevel[permission];
}
function adminDailyCountKey(action) { const admin = getCurrentAdmin(); return ADMIN_DAILY_ACTIONS_KEY + ':' + (admin?.admin_token || '') + ':' + new Date().toISOString().slice(0,10) + ':' + action; }
function adminDailyCount(action) { try { return Number(localStorage.getItem(adminDailyCountKey(action)) || 0); } catch { return 0; } }
function recordAdminAction(action) { const key = adminDailyCountKey(action); localStorage.setItem(key, String(adminDailyCount(action) + 1)); }
function adminDailyLimit(action) {
  const admin = getCurrentAdmin();
  const level = Number(admin?.admin_level || 0);
  // Эти действия только открывают/просматривают панели и не расходуют дневной лимит.
  if (['reviewAds', 'viewRestricted', 'viewOwnIp'].includes(action)) return Infinity;
  if (level >= 5) return Infinity;
  if (level === 4) {
    if (action === 'banAdmin' || action === 'unbanAdmin') return 4;
    return 6;
  }

  const level3Limits = {
    banToken: 3, unbanToken: 3, restrictAds: 4, unrestrictAds: 4,
    banTelegramId: 3, unbanTelegramId: 3, banAdmin: 3, unbanAdmin: 3, rejectAd: Infinity
  };
  const level2Limits = {
    banToken: 2, unbanToken: 2, restrictAds: 2, unrestrictAds: 2,
    banAdmin: 2, unbanAdmin: 2, rejectAd: Infinity
  };
  if (level === 3 && Object.prototype.hasOwnProperty.call(level3Limits, action)) return level3Limits[action];
  if (level === 2 && Object.prototype.hasOwnProperty.call(level2Limits, action)) return level2Limits[action];
  if (action === 'rejectAd') return Infinity;

  if (admin?.custom_permissions === true) {
    const permissionForAction = {
      banToken: ['banToken'], unbanToken: ['unban'],
      restrictAds: ['restrictAds'], unrestrictAds: ['restrictAds'],
      banTelegramId: ['banTelegramId'], unbanTelegramId: ['banTelegramId'],
      banIp: ['banIp'], unbanIp: ['banIp'], globalCreateToggle: ['globalCreateToggle'],
      banAdmin: ['banToken', 'unban', 'restrictAds'], unbanAdmin: ['unban']
    };
    const related = permissionForAction[action] || [];
    if (related.some(permission => adminHasPermission(permission))) {
      return level <= 1 ? 1 : level === 2 ? 2 : level === 3 ? 3 : 6;
    }
  }
  return 0;
}
function adminGuard(action, targetValue = '') {
  const admin = getCurrentAdmin(), lang = localStorage.getItem(LS.lang) || 'ru';
  const deny = message => { openModal(lang === 'ru' ? 'Недостаточно прав' : 'Permission denied', message); return false; };
  if (!admin) return deny(lang === 'ru' ? 'Действие доступно только администраторам.' : 'This action is for administrators only.');
  const permissionByAction = { reviewAds:'reviewAds', viewRestricted:'viewRestricted', banToken:'banToken', unbanToken:'unban', banTelegramId:'banTelegramId', unbanTelegramId:'unbanTelegramId', banIp:'banIp', unbanIp:'unbanIp', restrictAds:'restrictAds', unrestrictAds:'restrictAds', globalCreateToggle:'globalCreateToggle', manageAdmins:'manageAdmins', viewOwnIp:'viewOwnIp' };
  const permission = permissionByAction[action]; if (permission && !adminHasPermission(permission)) return deny(lang === 'ru' ? 'Это действие запрещено настройками ваших прав.' : 'Your permissions do not allow this action.');
  const targetText = String(targetValue || '').trim();
  const targetAdmin = (typeof ADMINS !== 'undefined' ? ADMINS : []).find(item => {
    const tokens = [item.admin_token, item.adminToken, item.token].filter(Boolean).map(String);
    const telegramIds = [item.telegram_id, item.telegramId, item.admin_telegram_id, item.adminTelegramId, item.user_id, item.userId].filter(Boolean).map(String);
    return tokens.includes(targetText) || telegramIds.includes(targetText);
  });
  if (['banTelegramId','unbanTelegramId'].includes(action)) {
    const selfTelegramId = String(window.Telegram?.WebApp?.initDataUnsafe?.user?.id || '');
    if (selfTelegramId && String(targetValue || '').trim() === selfTelegramId) return deny(lang === 'ru' ? 'Нельзя применить наказание к самому себе.' : 'You cannot punish yourself.');
  }
  if (action === 'banIp') {
    const ownIps = typeof getSavedUserAPIs === 'function' ? getSavedUserAPIs() : [];
    const normalizedTargetIp = String(targetValue || '').trim().toLowerCase();
    const isOwnIp = ownIps.some(ip => String(ip || '').trim().toLowerCase() === normalizedTargetIp);
    // Главный администратор 5-го уровня может добавить собственный IP в список.
    // runtimeIsMainAdmin исключает его аккаунт из применения этого IP-бана.
    if (isOwnIp && Number(admin.admin_level) < 5) {
      return deny(lang === 'ru' ? 'Нельзя заблокировать собственный IP-адрес.' : 'You cannot block your own IP address.');
    }
  }
  if (targetAdmin && ['banToken','unbanToken','restrictAds','unrestrictAds','banTelegramId','unbanTelegramId'].includes(action)) {
    const originalAction = action;
    const level = Number(admin.admin_level), targetLevel = Number(targetAdmin.admin_level);
    const targetToken = String(targetAdmin.admin_token || targetAdmin.adminToken || targetAdmin.token || '');
    const targetTelegramIds = [targetAdmin.telegram_id, targetAdmin.telegramId, targetAdmin.admin_telegram_id, targetAdmin.adminTelegramId, targetAdmin.user_id, targetAdmin.userId].filter(Boolean).map(String);
    const isSelfTarget = (targetToken && targetToken === String(admin.admin_token || '')) ||
      (targetTelegramIds.includes(String(window.Telegram?.WebApp?.initDataUnsafe?.user?.id || '')) && targetAdmin.admin_token === admin.admin_token);
    if (isSelfTarget) return deny(lang === 'ru' ? 'Нельзя применить наказание к самому себе.' : 'You cannot punish yourself.');
    const allowedTarget = level === 4 ? targetLevel >= 1 && targetLevel <= 3 : level === 5 ? targetLevel < 5 : level >= 2 && targetLevel === 1;
    if (!allowedTarget) return deny(lang === 'ru' ? (level === 4 ? 'Администратор 4-го уровня может наказывать только администраторов 1-го, 2-го и 3-го уровней.' : 'Нельзя наказывать себя и администраторов своего или более высокого уровня.') : 'You cannot punish yourself, peers, or higher-level administrators.');
    action = ['unbanToken','unrestrictAds','unbanTelegramId'].includes(originalAction) ? 'unbanAdmin' : 'banAdmin';
  }
  const limitAction = ({ unbanToken:'unbanToken', unbanTelegramId:'unbanTelegramId', unbanIp:'banIp', unrestrictAds:'unrestrictAds' })[action] || action;
  const limit = adminDailyLimit(limitAction); if (adminDailyCount(limitAction) >= limit) return deny(lang === 'ru' ? 'Достигнут дневной лимит для этого действия (' + limit + ').' : 'Daily limit reached for this action (' + limit + ').');
  return true;
}
function getAdminDisplayName(admin = getCurrentAdmin(), mode = 'ban') {
  if (!admin) return '';
  const hidePermission = mode === 'rejection' ? 'hideNameOnRejection' : 'hideNameOnBan';
  const hideSetting = mode === 'rejection' ? 'hideAdminNameOnRejection' : 'hideAdminNameOnBan';
  if (Number(admin.admin_level) === 5 && adminHasPermission(hidePermission) && localStorage.getItem(hideSetting) === 'true') return '';
  return String(admin.admin_name || ('Администратор ' + admin.admin_level + ' уровня'));
}
function updateAdminLevelBadge() {
  const admin = getCurrentAdmin();
  const input = $('admin-level-badge');
  const save = $('admin-level-save');
  const base = getBaseAdminByToken();
  const baseLevel = Number(base?.admin_level);
  const canLocallySet = baseLevel === 5 && base?.permissions?.changeOwnLevelLocally === true;

  // Исходный администратор 5-го уровня сохраняет переключатель даже в режиме понижения.
  // Остальным администраторам показываем только числовой бейдж их уровня.
  const levelBadge = $('admin-level-number');
  if (input) {
    input.value = String(admin?.admin_level || 5);
    input.hidden = !canLocallySet;
  }
  if (save) save.hidden = !canLocallySet;
  if (levelBadge) {
    levelBadge.textContent = String(admin?.admin_level || baseLevel || 1);
    levelBadge.hidden = canLocallySet || !admin;
  }

  // Сначала скрываем ВСЕ действия меню. Затем явно открываем только разрешённые текущему уровню.
  const menu = document.querySelector('#screen-admin .menu');
  if (menu) {
    // Скрываем только элементы меню, не вложенные кнопки/подписи внутри них.
    menu.querySelectorAll('.menu__item, .menu__group').forEach(item => { item.hidden = true; });
  }

  const permissionVisibility = {
    'admin-check': 'reviewAds',
    'admin-restricted': 'viewRestricted',
    'admin-user-statistics': 'viewUserStatistics',
    'admin-block-user': 'banToken',
    'admin-unblock-user': 'unban',
    'admin-ban-ip': 'banIp',
    'admin-unban-ip': 'unbanIp',
    'admin-ban-telegram-id': 'banTelegramId',
    'admin-unban-telegram-id': 'unbanTelegramId',
    'admin-ban-create-edit': 'restrictAds',
    'admin-unban-create-edit': 'restrictAds',
    'admin-close-app': 'globalCreateToggle',
    'admin-open-app': 'globalCreateToggle',
    'admin-disable-gas': 'globalCreateToggle',
    'admin-enable-gas': 'globalCreateToggle',
    'admin-disable-payments': 'globalCreateToggle',
    'admin-enable-payments': 'globalCreateToggle',
    'admin-disable-create-all': 'globalCreateToggle',
    'admin-enable-create-all': 'globalCreateToggle',
    'admin-disable-edit-all': 'globalCreateToggle',
    'admin-enable-edit-all': 'globalCreateToggle'
  };
  Object.entries(permissionVisibility).forEach(([id, permission]) => {
    const element = $(id);
    if (element) element.hidden = !adminHasPermission(permission);
  });
  const canManageReferralSystem = Number(admin?.admin_level || 0) >= 4;
  ['admin-referral-enable', 'admin-referral-disable'].forEach(id => {
    const element = $(id);
    if (element) element.hidden = !canManageReferralSystem;
  });
  const referralGroup = $('admin-referral-group');
  if (referralGroup) referralGroup.hidden = !canManageReferralSystem;
  const referralStatus = $('admin-referral-status');
  if (referralStatus) {
    referralStatus.hidden = !canManageReferralSystem;
    referralStatus.textContent = i18n[localStorage.getItem(LS.lang) || 'ru']?.adminReferralStatusLoading || 'Status: checking…';
  }

  // Управление реестром администраторов — только если доступ действительно разрешён.
  const canManageAdmins = typeof canManageAdminRegistry === 'function' && canManageAdminRegistry();
  ['admin-add-new', 'admin-edit-admin', 'admin-delete-admin'].forEach(id => {
    const button = $(id);
    if (button) button.hidden = !canManageAdmins;
  });
  const clear = $('admin-clear-localstorage');
  if (clear) clear.hidden = !(baseLevel === 5 && Number(admin?.admin_level) === 5);
  // Поиск IP показывается исходному администратору 5-го уровня независимо
  // от локального переключателя уровня. Кнопка не должна оставаться скрытой
  // после общего сброса видимости пунктов меню выше.
  const ipHistorySearch = $('admin-search-ip-history');
  if (ipHistorySearch) ipHistorySearch.hidden = Number(admin?.admin_level) !== 5;

  // Не оставляем заголовки пустых разделов: показываем только группы с доступными действиями.
  if (menu) {
    Array.from(menu.querySelectorAll('.menu__item:not([hidden])')).forEach(item => {
      let heading = item.previousElementSibling;
      while (heading && !heading.classList.contains('menu__group')) heading = heading.previousElementSibling;
      if (!heading) return;
      heading.hidden = false;
      // Для подразделов (например, "По IP") показываем и родительский заголовок.
      if (parseFloat(heading.style.fontSize || '0') <= 12) {
        let parent = heading.previousElementSibling;
        while (parent && !parent.classList.contains('menu__group')) parent = parent.previousElementSibling;
        if (parent) parent.hidden = false;
      }
    });
  }
  const ipCard = $('admin-ip-info-card');
  if (ipCard) ipCard.hidden = !adminHasPermission('viewOwnIp');
  if (ipCard && !ipCard.hidden) loadAdminOwnIp();

  // warning-system.js создаёт эти пункты динамически, поэтому обновляем их
  // после каждого пересчёта уровня, а не только при первоначальной загрузке.
  if (window.BuyAdWarnings?.updateAdminButtonVisibility) {
    window.BuyAdWarnings.updateAdminButtonVisibility();
  } else {
    const level = Number(admin?.admin_level || 0);
    const issue = $('warn-issue');
    const remove = $('warn-remove');
    const group = $('warn-tools-group');
    if (issue) issue.hidden = level < 2;
    if (remove) remove.hidden = level < 2;
    if (group) group.hidden = level < 2;
  }
}
$('admin-level-save')?.addEventListener('click', () => {
  const input = $('admin-level-badge');
  if (!input) return;
  const value = String(input.value || '').trim();
  const level = value === '' ? 5 : Number(value);
  const base = getBaseAdminByToken();
  if (Number(base?.admin_level) !== 5 || base?.permissions?.changeOwnLevelLocally !== true) {
    alert(buyAdUiText('Нет разрешения', 'Permission denied'));
    return;
  }
  if (!Number.isInteger(level) || level < 1 || level > 5) {
    alert(buyAdUiText('Укажите уровень от 1 до 5', 'Enter a level from 1 to 5'));
    return;
  }
  localStorage.setItem(ADMIN_LEVEL_LOCAL_KEY, String(level));
  // Пересчитываем интерфейс сразу, не показывая лишнее модальное окно.
  updateAdminLevelBadge();
  document.querySelectorAll('#screen-admin .menu__item[hidden], #screen-admin .menu__group[hidden]')
    .forEach(element => { element.setAttribute('aria-hidden', 'true'); });
  document.querySelectorAll('#screen-admin .menu__item:not([hidden]), #screen-admin .menu__group:not([hidden])')
    .forEach(element => { element.removeAttribute('aria-hidden'); });
});


function canManageAdminRegistry() {
  const base = getBaseAdminByToken();
  const active = getCurrentAdmin();
  return Number(base?.admin_level) === 5
    && Number(active?.admin_level) === 5
    && base?.permissions?.manageAdmins === true
    && adminHasPermission('manageAdmins');
}

async function persistAdminRegistry(nextAdmins, commitMessage) {
  if (!canManageAdminRegistry()) {
    throw new Error('Управлять списком администраторов может только главный администратор 5-го уровня.');
  }
  if (!Array.isArray(nextAdmins) || !nextAdmins.length) {
    throw new Error('В списке должен оставаться хотя бы один администратор.');
  }

  const permissionNames = Object.keys(ADMIN_PERMISSION_LABELS);
  const seenTokens = new Set();
  const normalizedAdmins = nextAdmins.map(admin => {
    const token = String(admin?.admin_token || '').trim();
    if (!token || seenTokens.has(token)) {
      throw new Error('У каждого администратора должен быть уникальный непустой токен.');
    }
    seenTokens.add(token);
    const level = Number(admin.admin_level);
    if (!Number.isInteger(level) || level < 1 || level > 5) {
      throw new Error('Уровень администратора должен быть от 1 до 5.');
    }
    const defaults = getDefaultAdminPermissions(level);
    const currentPermissions = admin.permissions && typeof admin.permissions === 'object' ? admin.permissions : {};
    const permissions = {};
    permissionNames.forEach(permission => {
      permissions[permission] = Object.prototype.hasOwnProperty.call(currentPermissions, permission)
        ? currentPermissions[permission] === true
        : defaults[permission] === true;
    });
    // Реестр администраторов остаётся исключительным правом 5-го уровня.
    permissions.manageAdmins = level === 5 && permissions.manageAdmins === true;
    return { ...admin, admin_level: level, admin_token: token, permissions };
  });

  const tokenEndpoint = 'https://script.google.com/macros/s/AKfycbzTDNI5q2qAUWHoXsm5KJWlnrv0ivvK5LI6Gbevp9A-u31L48D0wZbWuDnD-X52vo-MOA/exec';
  const authResponse = await fetch(tokenEndpoint, { cache: 'no-store' });
  if (!authResponse.ok) throw new Error('Не удалось получить разрешение на сохранение администраторов.');
  const authData = await authResponse.json();
  if (!authData?.token) throw new Error('Источник не вернул токен GitHub.');

  const url = 'https://api.github.com/repos/hello23445/buyAd/contents/admin.js';
  const fileResponse = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + authData.token }
  });
  if (!fileResponse.ok) {
    const errorData = await fileResponse.json().catch(() => ({}));
    throw new Error('Не удалось прочитать список администраторов: ' + (errorData.message || fileResponse.status));
  }
  const file = await fileResponse.json();
  const source = decodeURIComponent(escape(atob(String(file.content || '').replace(/\n/g, ''))));
  const arrayStart = source.indexOf('const ADMINS = [');
  const closeIndex = source.indexOf('];', arrayStart);
  if (arrayStart < 0 || closeIndex < 0) throw new Error('Не удалось определить список ADMINS в admin.js.');

  const replacement = 'const ADMINS = ' + JSON.stringify(normalizedAdmins, null, 2) + ';';
  const newSource = source.slice(0, arrayStart) + replacement + source.slice(closeIndex + 2);
  const encoded = btoa(unescape(encodeURIComponent(newSource)));
  const saveResponse = await fetch(url, {
    method: 'PUT',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + authData.token,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message: commitMessage || 'Update administrator registry from admin menu',
      content: encoded,
      sha: file.sha
    })
  });
  const saveResult = await saveResponse.json().catch(() => ({}));
  if (!saveResponse.ok) {
    throw new Error('GitHub не сохранил список администраторов: ' + (saveResult.message || saveResponse.status));
  }
  return saveResult;
}

function openAdminRegistryResult(title, message) {
  openModal(title, message, [
    { text: buyAdUiText('Перезагрузить приложение', 'Restart app'), onClick: () => location.reload() }
  ]);
}

async function saveAdminRegistryChanges(nextAdmins, commitMessage, successTitle, successMessage) {
  if (!canManageAdminRegistry()) {
    closeModal();
    openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Управлять администраторами может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can manage administrators.'));
    return;
  }
  closeModal();
  showPreloader();
  try {
    await persistAdminRegistry(nextAdmins, commitMessage);
    hidePreloader();
    openAdminRegistryResult(successTitle, successMessage + ' Перезагрузите приложение, чтобы применить изменения.');
  } catch (error) {
    hidePreloader();
    openModal(buyAdUiText('Не удалось сохранить изменения', 'Could not save changes'), error?.message || buyAdUiText('Произошла ошибка при сохранении.', 'An error occurred while saving.'));
  }
}

function openAddAdminModal() {
  const base = getBaseAdminByToken();
  const active = getCurrentAdmin();
  if (Number(base?.admin_level) !== 5 || Number(active?.admin_level) !== 5 || !adminHasPermission('manageAdmins')) {
    openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Добавлять администраторов может только администратор 5-го уровня с соответствующим правом.', 'Only a level 5 administrator with the required permission can add administrators.'));
    return;
  }

  const form = document.createElement('div');
  form.className = 'admin-create-form';

  const nameLabel = document.createElement('label');
  nameLabel.className = 'admin-create-field';
  const nameTitle = document.createElement('span');
  nameTitle.textContent = buyAdUiText('Имя нового админа', 'New administrator name');
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.required = true;
  nameInput.autocomplete = 'off';
  nameInput.maxLength = 80;
  nameInput.placeholder = buyAdUiText('Введите имя администратора', 'Enter administrator name');
  nameLabel.append(nameTitle, nameInput);
  form.appendChild(nameLabel);

  const tokenLabel = document.createElement('label');
  tokenLabel.className = 'admin-create-field';
  const tokenTitle = document.createElement('span');
  tokenTitle.textContent = buyAdUiText('Токен нового админа', 'New administrator token');
  const tokenInput = document.createElement('input');
  tokenInput.type = 'text';
  tokenInput.autocomplete = 'off';
  tokenInput.spellcheck = false;
  tokenInput.placeholder = buyAdUiText('Введите токен', 'Enter token');
  tokenLabel.append(tokenTitle, tokenInput);
  form.appendChild(tokenLabel);

  const levelLabel = document.createElement('label');
  levelLabel.className = 'admin-create-field';
  const levelTitle = document.createElement('span');
  levelTitle.textContent = buyAdUiText('Уровень админа', 'Administrator level');
  const levelSelect = document.createElement('select');
  for (let level = 1; level <= 5; level++) {
    const option = document.createElement('option');
    option.value = String(level);
    option.textContent = buyAdUiText(level + '-й уровень', 'Level ' + level);
    levelSelect.appendChild(option);
  }
  levelSelect.value = '1';
  levelLabel.append(levelTitle, levelSelect);
  form.appendChild(levelLabel);

  const permissionsTitle = document.createElement('div');
  permissionsTitle.className = 'admin-permissions-heading';
  permissionsTitle.textContent = buyAdUiText('Права доступа', 'Permissions');
  form.appendChild(permissionsTitle);

  const permissionsList = document.createElement('div');
  permissionsList.className = 'admin-permissions-list';
  const permissionInputs = {};
  Object.entries(ADMIN_PERMISSION_LABELS).forEach(([permission, labelText]) => {
    const optionLabel = document.createElement('label');
    optionLabel.className = 'admin-permission-option';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = false;
    const label = document.createElement('span');
    label.textContent = translateAdminPermissionLabel(labelText);
    optionLabel.append(checkbox, label);
    permissionsList.appendChild(optionLabel);
    permissionInputs[permission] = checkbox;
  });
  form.appendChild(permissionsList);

  const applyLevelPermissions = () => {
    const preset = getDefaultAdminPermissions(Number(levelSelect.value));
    Object.entries(permissionInputs).forEach(([permission, checkbox]) => {
      checkbox.checked = preset[permission] === true;
    });
  };
  levelSelect.addEventListener('change', applyLevelPermissions);
  applyLevelPermissions();

  openModal(buyAdUiText('Добавить нового админа', 'Add administrator'), form, []);
  const actions = $('modal-actions');
  if (actions) actions.innerHTML = '';

  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.className = 'btn btn--ghost';
  cancelButton.textContent = buyAdUiText('Отмена', 'Cancel');
  cancelButton.onclick = () => closeModal();

  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.className = 'btn btn--primary';
  saveButton.textContent = buyAdUiText('Создать администратора', 'Create administrator');
  saveButton.onclick = async () => {
    const adminName = String(nameInput.value || '').trim();
    if (!adminName) {
      alert(buyAdUiText('Введите имя нового администратора.', 'Enter the new administrator name.'));
      nameInput.focus();
      return;
    }
    const token = String(tokenInput.value || '').trim();
    if (!token) {
      alert(buyAdUiText('Введите токен нового администратора.', 'Enter the new administrator token.'));
      tokenInput.focus();
      return;
    }
    if ((typeof ADMINS !== 'undefined' ? ADMINS : []).some(item => item.admin_token === token)) {
      alert(buyAdUiText('Такой токен уже используется.', 'This token is already in use.'));
      tokenInput.focus();
      return;
    }

    const selectedLevel = Number(levelSelect.value);
    const permissions = {};
    Object.entries(permissionInputs).forEach(([permission, checkbox]) => {
      permissions[permission] = checkbox.checked;
    });
    const newAdmin = {
      admin_name: adminName,
      admin_level: selectedLevel,
      admin_token: token,
      permissions,
      custom_permissions: true
    };

    if (!canManageAdminRegistry()) {
      alert(buyAdUiText('Добавлять администраторов может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can add administrators.'));
      closeModal();
      return;
    }

    await saveAdminRegistryChanges(
      [...ADMINS, newAdmin],
      'Add administrator from admin menu',
      'Администратор добавлен',
      'Новый администратор сохранён.'
    );
  };

  if (actions) {
    actions.append(cancelButton, saveButton);
  }
  setTimeout(() => nameInput.focus(), 50);
}
$('admin-add-new')?.addEventListener('click', openAddAdminModal);

function appendAdminModalActions(cancelText, actionText, actionHandler, actionClass = 'btn btn--primary') {
  const actions = $('modal-actions');
  if (actions) actions.innerHTML = '';
  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.className = 'btn btn--ghost';
  cancelButton.textContent = buyAdUiText('Отмена', 'Cancel');
  cancelButton.onclick = () => closeModal();
  const actionButton = document.createElement('button');
  actionButton.type = 'button';
  actionButton.className = actionClass;
  actionButton.textContent = buyAdUiTranslate(actionText);
  actionButton.onclick = actionHandler;
  if (actions) actions.append(cancelButton, actionButton);
}

function appendAdminOption(select, admin) {
  const option = document.createElement('option');
  option.value = admin.admin_token;
  const tokenSuffix = String(admin.admin_token || '').slice(-4);
  option.textContent = (admin.admin_name || buyAdUiText('Администратор', 'Administrator')) + ' — ' + buyAdUiText(admin.admin_level + '-й уровень', 'Level ' + admin.admin_level) + (tokenSuffix ? ' (…' + tokenSuffix + ')' : '');
  select.appendChild(option);
}

function createAdminPermissionEditor(initialLevel, initialPermissions = {}) {
  const levelLabel = document.createElement('label');
  levelLabel.className = 'admin-create-field';
  const levelTitle = document.createElement('span');
  levelTitle.textContent = buyAdUiText('Уровень админа', 'Administrator level');
  const levelSelect = document.createElement('select');
  for (let level = 1; level <= 5; level++) {
    const option = document.createElement('option');
    option.value = String(level);
    option.textContent = buyAdUiText(level + '-й уровень', 'Level ' + level);
    levelSelect.appendChild(option);
  }
  levelSelect.value = String(initialLevel);
  levelLabel.append(levelTitle, levelSelect);

  const permissionsTitle = document.createElement('div');
  permissionsTitle.className = 'admin-permissions-heading';
  permissionsTitle.textContent = buyAdUiText('Права доступа', 'Permissions');
  const permissionsList = document.createElement('div');
  permissionsList.className = 'admin-permissions-list';
  const permissionInputs = {};
  Object.entries(ADMIN_PERMISSION_LABELS).forEach(([permission, labelText]) => {
    const optionLabel = document.createElement('label');
    optionLabel.className = 'admin-permission-option';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const label = document.createElement('span');
    label.textContent = translateAdminPermissionLabel(labelText);
    optionLabel.append(checkbox, label);
    permissionsList.appendChild(optionLabel);
    permissionInputs[permission] = checkbox;
  });

  const setPermissions = permissions => {
    const defaults = getDefaultAdminPermissions(Number(levelSelect.value));
    Object.entries(permissionInputs).forEach(([permission, checkbox]) => {
      checkbox.checked = Object.prototype.hasOwnProperty.call(permissions || {}, permission)
        ? permissions[permission] === true
        : defaults[permission] === true;
    });
  };
  levelSelect.addEventListener('change', () => setPermissions(getDefaultAdminPermissions(Number(levelSelect.value))));
  setPermissions(initialPermissions);

  const readPermissions = () => Object.fromEntries(
    Object.entries(permissionInputs).map(([permission, checkbox]) => [permission, checkbox.checked])
  );
  return { levelLabel, levelSelect, permissionsTitle, permissionsList, setPermissions, readPermissions };
}

function openEditAdminModal() {
  if (!canManageAdminRegistry()) {
    openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Изменять администраторов может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can edit administrators.'));
    return;
  }
  const currentAdmin = getBaseAdminByToken();
  const manageableAdmins = (typeof ADMINS !== 'undefined' ? ADMINS : []).filter(item => item.admin_token !== currentAdmin?.admin_token);
  if (!manageableAdmins.length) {
    openModal(buyAdUiText('Нет других администраторов', 'No other administrators'), buyAdUiText('Для изменения прав должен существовать хотя бы один другой администратор.', 'At least one other administrator must exist to edit permissions.'));
    return;
  }

  const form = document.createElement('div');
  form.className = 'admin-create-form';
  const targetLabel = document.createElement('label');
  targetLabel.className = 'admin-create-field';
  const targetTitle = document.createElement('span');
  targetTitle.textContent = buyAdUiText('Выберите администратора', 'Select administrator');
  const targetSelect = document.createElement('select');
  manageableAdmins.forEach(item => appendAdminOption(targetSelect, item));
  targetLabel.append(targetTitle, targetSelect);
  form.appendChild(targetLabel);

  const editor = createAdminPermissionEditor(manageableAdmins[0].admin_level, manageableAdmins[0].permissions);
  form.append(editor.levelLabel, editor.permissionsTitle, editor.permissionsList);
  targetSelect.addEventListener('change', () => {
    const target = manageableAdmins.find(item => item.admin_token === targetSelect.value);
    if (!target) return;
    editor.levelSelect.value = String(target.admin_level);
    editor.setPermissions(target.permissions || {});
  });

  openModal(buyAdUiText('Изменить права админа', 'Edit administrator permissions'), form, []);
  appendAdminModalActions('Отмена', 'Сохранить изменения', async () => {
    if (!canManageAdminRegistry()) {
      closeModal();
      openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Управлять администраторами может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can manage administrators.'));
      return;
    }
    const target = manageableAdmins.find(item => item.admin_token === targetSelect.value);
    if (!target || target.admin_token === getBaseAdminByToken()?.admin_token) {
      openModal(buyAdUiText('Неверный выбор', 'Invalid selection'), buyAdUiText('Нельзя изменить текущего администратора.', 'You cannot edit the current administrator.'));
      return;
    }
    const nextLevel = Number(editor.levelSelect.value);
    const nextPermissions = editor.readPermissions();
    const nextAdmins = ADMINS.map(item => {
      if (item.admin_token !== target.admin_token) return item;
      let name = item.admin_name;
      if (/^Администратор\s+\d+\s+уровня$/i.test(name || '') || name === 'Главный администратор') {
        name = nextLevel === 5 ? 'Главный администратор' : 'Администратор ' + nextLevel + ' уровня';
      }
      return { ...item, admin_name: name, admin_level: nextLevel, permissions: nextPermissions, custom_permissions: true };
    });
    await saveAdminRegistryChanges(
      nextAdmins,
      'Update administrator level and permissions',
      'Права админа обновлены',
      'Уровень и разрешения администратора сохранены.'
    );
  });
}
$('admin-edit-admin')?.addEventListener('click', openEditAdminModal);

function openDeleteAdminModal() {
  if (!canManageAdminRegistry()) {
    openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Удалять администраторов может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can delete administrators.'));
    return;
  }
  const currentAdmin = getBaseAdminByToken();
  const manageableAdmins = (typeof ADMINS !== 'undefined' ? ADMINS : []).filter(item => item.admin_token !== currentAdmin?.admin_token);
  if (!manageableAdmins.length) {
    openModal(buyAdUiText('Нет других администраторов', 'No other administrators'), buyAdUiText('Для удаления должен существовать хотя бы один другой администратор.', 'At least one other administrator must exist to delete an administrator.'));
    return;
  }

  const form = document.createElement('div');
  form.className = 'admin-create-form';
  const targetLabel = document.createElement('label');
  targetLabel.className = 'admin-create-field';
  const targetTitle = document.createElement('span');
  targetTitle.textContent = buyAdUiText('Выберите администратора', 'Select administrator');
  const targetSelect = document.createElement('select');
  manageableAdmins.forEach(item => appendAdminOption(targetSelect, item));
  targetLabel.append(targetTitle, targetSelect);
  form.appendChild(targetLabel);

  const warning = document.createElement('p');
  warning.className = 'hint';
  warning.textContent = buyAdUiText('Удаление необратимо. Текущий главный администратор недоступен для удаления.', 'Deletion cannot be undone. The current chief administrator cannot be deleted.');
  form.appendChild(warning);

  openModal(buyAdUiText('Удалить админа', 'Delete administrator'), form, []);
  appendAdminModalActions('Отмена', 'Удалить админа', async () => {
    if (!canManageAdminRegistry()) {
      closeModal();
      openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Управлять администраторами может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can manage administrators.'));
      return;
    }
    const target = manageableAdmins.find(item => item.admin_token === targetSelect.value);
    if (!target || target.admin_token === getBaseAdminByToken()?.admin_token) {
      openModal(buyAdUiText('Неверный выбор', 'Invalid selection'), buyAdUiText('Нельзя удалить текущего администратора.', 'You cannot delete the current administrator.'));
      return;
    }
    const confirmed = await confirmAdminMenuAction(
      'Подтвердить удаление администратора',
      'Удалить администратора «' + (target.admin_name || target.admin_token) + '»? Это действие нельзя отменить.',
      'Удалить',
      true
    );
    if (!confirmed) return;
    await saveAdminRegistryChanges(
      ADMINS.filter(item => item.admin_token !== target.admin_token),
      'Delete administrator from admin menu',
      'Администратор удалён',
      'Администратор удалён из списка.'
    );
  }, 'btn btn--ghost');
}
$('admin-delete-admin')?.addEventListener('click', openDeleteAdminModal);

$('admin-clear-localstorage')?.addEventListener('click', async () => {
 const token=localStorage.getItem(LS.token)||'', base=(typeof ADMINS!=='undefined'?ADMINS:[]).find(x=>x.admin_token===token);
 if (Number(base?.admin_level) !== 5 || Number(getCurrentAdmin()?.admin_level) !== 5) {
   openModal(buyAdUiText('Недостаточно прав', 'Insufficient permissions'), buyAdUiText('Очистить локальные данные может только главный администратор 5-го уровня.', 'Only the level 5 chief administrator can clear local data.'));
   return;
 }
 const confirmed = await confirmAdminMenuAction(
   'Очистить локальные данные?',
   'Токен, Telegram ID и сохранённые настройки приложения будут сохранены. Остальные локальные данные будут удалены.',
   'Очистить',
   true
 );
 if (confirmed) {
  const preserved = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && (key === LS.token || /telegram.?id|user.?id|setting|theme|lang|appSize|confirmation|position|title|closing|buyAdWarnings|buyAdUserLogs|buyAdAdminLogs|buyAd_warningAdCreated/i.test(key))) preserved[key] = localStorage.getItem(key);
  }
  localStorage.clear();
  Object.entries(preserved).forEach(([key, value]) => localStorage.setItem(key, value));
  location.reload();
}
});

// Private GAS API: sensitive punishment data is never read from the public admin2.js file.
(function initBuyAdPrivateDataApi() {
  let sequence = 0;
  function call(action, params = {}) {
    return new Promise((resolve, reject) => {
      if (!GAS_PRIVATE_DATA_URL) return reject(new Error('Не настроен адрес приватного сервера.'));
      const callbackName = '__buyadPrivateDataCallback_' + Date.now() + '_' + (++sequence);
      const query = new URLSearchParams({
        action: String(action || ''),
        initData: String(tg?.initData || ''),
        userToken: String(localStorage.getItem(LS.token) || ''),
        callback: callbackName
      });
      if (params && params.userIp) query.set('userIp', String(params.userIp));
      if (params && Array.isArray(params.userIPs)) query.set('userIPs', JSON.stringify(params.userIPs));
      if (params && Object.keys(params).some(key => key !== 'userIp' && key !== 'userIPs')) {
        const payload = { ...params };
        // sendAdNotification reads userIp from the JSON payload on GAS.
        // Keep the top-level userIp for legacy actions, but also include it here.
        delete payload.userIPs;
        query.set('payload', JSON.stringify(payload));
      }
      const script = document.createElement('script');
      let settled = false;
      const finish = (error, result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
        script.remove();
        if (error) reject(error); else resolve(result);
      };
      const timer = setTimeout(() => finish(new Error('Сервер не ответил за отведённое время.')), 15000);
      window[callbackName] = result => finish(null, result);
      script.onerror = () => finish(new Error('Не удалось связаться с приватным сервером.'));
      script.src = GAS_PRIVATE_DATA_URL + (GAS_PRIVATE_DATA_URL.includes('?') ? '&' : '?') + query.toString();
      document.head.appendChild(script);
    });
  }
  window.BuyAdPrivateData = { call };
})();

let runtimeIsMainAdmin = false;
let runtimeAdmin2ConfigLoaded = false;
let runtimeAdmin2Config = {
  BanForever: [''],
  BlockCreateAds: [''],
  BlockedUsersTelegramID: [''],
  BlockedUsersIPadresses: [''],
  CloseApp: '',
  GASESES: '',
  Purchases2: '',
  disableCreateAds2: '',
  disableEditingAds: ''
};

function parseExportArray(name, content) {
  const re = new RegExp(`export\\s+const\\s+${name}\\s*=\\s*(\\[[\\s\\S]*?\\])\\s*;`);
  const match = content.match(re);
  if (!match) return [''];
  try {
    return JSON.parse(match[1]);
  } catch (e) {
    return [''];
  }
}

function parseExportValue(name, content) {
  const re = new RegExp(`export\\s+const\\s+${name}\\s*=\\s*(['"])(.*?)\\1\\s*;`);
  const match = content.match(re);
  return match ? match[2] : '';
}

async function loadAdmin2Config() {
  try {
    // Public admin2.js is used only for non-sensitive global switches.
    const response = await fetch(ADMIN2_PATH, { cache: 'no-store' });
    if (!response.ok) throw new Error('Не удалось загрузить публичные настройки: ' + response.status);
    const content = await response.text();

    let serverResponse = await window.BuyAdPrivateData.call('getAdminData');
    if (!serverResponse || serverResponse.ok !== true) {
      serverResponse = await window.BuyAdPrivateData.call('getMyRestrictions', {
        userIp: await getClientIp() || '',
        userIPs: getSavedUserAPIs(),
        userToken: String(localStorage.getItem(LS.token) || '')
      });
    }
    if (!serverResponse || serverResponse.ok !== true || !serverResponse.data) {
      throw new Error(serverResponse?.error || 'Приватный сервер не вернул данные ограничений.');
    }

    const data = serverResponse.data;
    runtimeIsMainAdmin = Number(serverResponse.admin?.admin_level || 0) >= 5;
    runtimeAdmin2Config = {
      BanForever: Array.isArray(data.BanForever) ? data.BanForever : [],
      BlockCreateAds: Array.isArray(data.BlockCreateAds) ? data.BlockCreateAds : [],
      BlockedUsersTelegramID: Array.isArray(data.BlockedUsersTelegramID) ? data.BlockedUsersTelegramID : [],
      BlockedUsersIPadresses: Array.isArray(data.BlockedUsersIPadresses) ? data.BlockedUsersIPadresses : [],
      CloseApp: parseExportValue('CloseApp', content),
      GASESES: parseExportValue('GASESES', content),
      Purchases2: parseExportValue('Purchases2', content),
      disableCreateAds2: parseExportValue('disableCreateAds2', content),
      disableEditingAds: parseExportValue('disableEditingAds', content),
      UserWarnings: Array.isArray(data.UserWarnings) ? data.UserWarnings : [],
      AdminRestrictions: Array.isArray(data.AdminRestrictions) ? data.AdminRestrictions : [],
      UserLogs: []
    };
    runtimeAdmin2ConfigLoaded = true;
    window.__buyadRuntimeWarnings = runtimeAdmin2Config.UserWarnings;
    window.dispatchEvent(new CustomEvent('buyad:admin2-config-loaded', {
      detail: {
        UserWarnings: runtimeAdmin2Config.UserWarnings,
        UserLogs: runtimeAdmin2Config.UserLogs,
        serverAdmin: serverResponse.admin || null
      }
    }));
    const lang = localStorage.getItem(LS.lang) || 'ru';
    const token = localStorage.getItem(LS.token);
    const isAdmin = ADMIN_TOKENS.includes(token);
    if (isAppClosed() && !isAdmin) {
      hideAllScreens();
      showAppUnavailableModal(lang);
      return;
    }
    await applyRuntimeBlockings();
    applyAdminFeatureRestrictions();
    handlePendingUserNotification(data.UserNotification);
  } catch (e) {
    console.warn('Failed to load private admin data', e);
  }
}

function getRuntimeConfig(name, fallback) {
  if (runtimeAdmin2ConfigLoaded && Object.prototype.hasOwnProperty.call(runtimeAdmin2Config, name)) {
    return runtimeAdmin2Config[name];
  }
  return fallback;
}

function runtimeArray(name, fallback) {
  const value = getRuntimeConfig(name, fallback);
  if (!Array.isArray(value)) return fallback || [];
  const now = Date.now();
  return value.filter(entry => {
    if (!entry || typeof entry !== 'object' || !entry.expiresAt) return true;
    const expiresAt = Date.parse(entry.expiresAt);
    return !Number.isFinite(expiresAt) || expiresAt > now;
  });
}

function isAdminRestrictionActive(type) {
  const id = String(tg?.initDataUnsafe?.user?.id || '');
  const token = String(localStorage.getItem(LS.token) || '');
  return runtimeArray('AdminRestrictions', []).some(entry => entry && entry.type === type &&
    ((!entry.telegramId && !entry.token) || (id && String(entry.telegramId || '') === id) || (token && String(entry.token || '') === token)));
}

window.BuyAdAdminRestrictionActive = isAdminRestrictionActive;
if (!window.__buyAdSettingsRestrictionListener) {
  window.__buyAdSettingsRestrictionListener = true;
  document.addEventListener('click', event => {
    if (!isAdminRestrictionActive('settings_block')) return;
    const control = event.target?.closest?.('#screen-settings button, #screen-settings [role="button"], #screen-settings .seg, #screen-settings .settings-item');
    if (!control || control.id === 'back-from-settings' || control.closest('#back-from-settings')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openModal(buyAdUiText('Настройки недоступны', 'Settings unavailable'), buyAdUiText('Изменение настроек для этого аккаунта отключено.', 'Changing settings is disabled for this account.'));
  }, true);
}

function applyAdminFeatureRestrictions() {
  const freezeBlocked = isAdminRestrictionActive('freeze_block');
  const deleteBlocked = isAdminRestrictionActive('delete_block');
  const statsBlocked = isAdminRestrictionActive('block_stats');
  const settingsBlocked = isAdminRestrictionActive('settings_block');
  const inputsBlocked = isAdminRestrictionActive('fban');
  document.querySelectorAll('input, textarea, select, [contenteditable="true"], [role="textbox"], [role="combobox"], [role="spinbutton"], [role="searchbox"]').forEach(element => {
    if (element.closest('#main-admin-command-chat')) return;
    const inSettings = !!element.closest('#screen-settings');
    const shouldDisable = inputsBlocked || (settingsBlocked && inSettings);
    if (shouldDisable) {
      if (element.dataset.adminRestrictionWasDisabled === undefined) {
        element.dataset.adminRestrictionWasDisabled = element.disabled ? 'true' : 'false';
        element.dataset.adminRestrictionWasContentEditable = element.getAttribute('contenteditable') || '';
      }
      // Native form controls are disabled through their actual disabled property.
      // Custom editable controls also receive disabled/aria-disabled and lose editability.
      element.disabled = true;
      element.setAttribute('disabled', '');
      element.setAttribute('aria-disabled', 'true');
      if (element.isContentEditable || element.hasAttribute('contenteditable')) {
        element.setAttribute('contenteditable', 'false');
      }
    } else if (element.dataset.adminRestrictionWasDisabled !== undefined) {
      const wasDisabled = element.dataset.adminRestrictionWasDisabled === 'true';
      element.disabled = wasDisabled;
      if (wasDisabled) element.setAttribute('disabled', '');
      else element.removeAttribute('disabled');
      const previousEditable = element.dataset.adminRestrictionWasContentEditable;
      if (previousEditable) element.setAttribute('contenteditable', previousEditable);
      else if (element.hasAttribute('contenteditable')) element.removeAttribute('contenteditable');
      delete element.dataset.adminRestrictionWasDisabled;
      delete element.dataset.adminRestrictionWasContentEditable;
      element.removeAttribute('aria-disabled');
    }
  });
  document.querySelectorAll('.freeze-btn, .ad-freeze-btn, [data-action="freeze-ad"]').forEach(button => {
    button.disabled = freezeBlocked;
    button.setAttribute('aria-disabled', freezeBlocked ? 'true' : 'false');
  });
  document.querySelectorAll('.delete-ad-btn, .ad-delete-btn, [data-action="delete-ad"]').forEach(button => {
    button.disabled = deleteBlocked;
    button.setAttribute('aria-disabled', deleteBlocked ? 'true' : 'false');
  });
  document.querySelectorAll('.ad-statistics-btn, .statistics-btn, [data-action="ad-statistics"]').forEach(button => {
    button.disabled = statsBlocked;
    button.setAttribute('aria-disabled', statsBlocked ? 'true' : 'false');
  });
}

// Apply input restrictions to controls that are rendered after the initial page load.
if (!window.__buyAdAdminRestrictionObserver) {
  window.__buyAdAdminRestrictionObserver = new MutationObserver(records => {
    if (records.some(record => record.addedNodes && record.addedNodes.length)) {
      applyAdminFeatureRestrictions();
    }
  });
  window.__buyAdAdminRestrictionObserver.observe(document.documentElement, { childList: true, subtree: true });
}


let activeUserNotificationId = '';
function handlePendingUserNotification(notification) {
  if (!notification || !notification.id) {
    if (activeUserNotificationId) { activeUserNotificationId = ''; closeModal(); }
    return;
  }
  if (activeUserNotificationId === String(notification.id)) return;
  activeUserNotificationId = String(notification.id);
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const body = document.createElement('div');
  const message = document.createElement('p');
  message.textContent = String(notification.message || '');
  message.style.whiteSpace = 'pre-wrap';
  const sender = document.createElement('p');
  sender.textContent = (lang === 'ru' ? 'Отправитель: ' : 'From: ') + (notification.adminNameHidden ? (lang === 'ru' ? 'Администрация' : 'Administration') : String(notification.adminName || (lang === 'ru' ? 'Администрация' : 'Administration')));
  const label = document.createElement('label');
  label.textContent = lang === 'ru' ? 'Ваш ответ' : 'Your reply';
  label.style.display = 'block';
  label.style.marginTop = '12px';
  const input = document.createElement('textarea');
  input.rows = 4;
  input.maxLength = 1000;
  input.placeholder = lang === 'ru' ? 'Введите ответ…' : 'Type your reply…';
  input.style.width = '100%';
  input.style.marginTop = '8px';
  label.appendChild(input);
  body.append(message, sender, label);
  openModal(lang === 'ru' ? 'Требуется ваш ответ' : 'Your reply is required', body, [{
    text: lang === 'ru' ? 'Отправить ответ' : 'Send reply',
    onClick: async () => {
      const answer = String(input.value || '').trim();
      if (!answer) {
        activeUserNotificationId = '';
        openModal(lang === 'ru' ? 'Введите ответ' : 'Enter a reply', lang === 'ru' ? 'Перед отправкой напишите ответ.' : 'Please write a reply before sending.');
        return;
      }
      try {
        const response = await window.BuyAdPrivateData.call('respondUserNotification', { notificationId: String(notification.id), answer, userToken: String(localStorage.getItem(LS.token) || '') });
        if (!response || response.ok !== true) throw new Error(response?.error || 'Не удалось отправить ответ.');
        activeUserNotificationId = '';
        openModal(lang === 'ru' ? 'Ответ отправлен' : 'Reply sent', lang === 'ru' ? 'Ваш ответ передан администрации.' : 'Your reply has been sent to the administration.');
      } catch (error) {
        activeUserNotificationId = '';
        openModal(lang === 'ru' ? 'Не удалось отправить ответ' : 'Could not send reply', String(error.message || error));
      }
    }
  }], { onClose: () => { activeUserNotificationId = ''; } });
}

let buyAdJokeNavigationBypass = false;
function openRandomJokeDestination(excludedScreen) {
  const excluded = Array.isArray(excludedScreen) ? excludedScreen : [excludedScreen];
  const destinations = [
    { screen: 'screen-create', button: 'nav-create' },
    { screen: 'screen-myads', button: 'nav-myads' },
    { screen: 'screen-crystals', button: 'nav-crystals' },
    { screen: 'screen-referrals', button: 'nav-referral' }
  ].filter(item => !excluded.includes(item.screen) && $(item.button));
  if (!destinations.length) return false;
  const destination = destinations[Math.floor(Math.random() * destinations.length)];
  buyAdJokeNavigationBypass = true;
  try { $(destination.button).click(); }
  finally { buyAdJokeNavigationBypass = false; }
  return true;
}
function handleJokeNavigation(event) {
  if (buyAdJokeNavigationBypass || !isAdminRestrictionActive('user_joke')) return false;
  const current = document.querySelector('.screen:not([hidden])')?.id || 'screen-main';
  const target = event?.target?.closest?.('#nav-create, #nav-myads, #nav-crystals, #nav-referral, [id^="back-from-"]');
  if (!target) return false;
  event.preventDefault();
  event.stopImmediatePropagation();
  const intended = ({ 'nav-create':'screen-create', 'nav-myads':'screen-myads', 'nav-crystals':'screen-crystals', 'nav-referral':'screen-referrals' })[target.id];
  openRandomJokeDestination(intended ? [current, intended] : [current]);
  return true;
}
if (!window.__buyAdJokeNavigationListener) {
  window.__buyAdJokeNavigationListener = true;
  document.addEventListener('click', handleJokeNavigation, true);
}
function isRuntimeValue(name, expectedValue, fallback) {
  return getRuntimeConfig(name, fallback) === expectedValue;
}

function isAppClosed() {
  return isRuntimeValue('CloseApp', 'closed', closeApp);
}

function isGasDisabled() {
  if (isRuntimeValue('GASESES', 'no', GASES)) return true;

  const token = localStorage.getItem(LS.token);
  const isTokenBan = !!findPunishmentEntry('BanForever', token);
  const telegramId = String(tg?.initDataUnsafe?.user?.id || '');
  const isTelegramBan = telegramId && !!findPunishmentEntry('BlockedUsersTelegramID', telegramId);

  return isTokenBan || isTelegramBan || currentUserIpBlocked;
}

function isPaymentsDisabled() {
  return isRuntimeValue('Purchases2', 'no', '') || localStorage.getItem('buyAdPaymentsStatus') === 'disabled' || isAdminRestrictionActive('user_cblock');
}

function isEditingDisabledGlobally() {
  return isRuntimeValue('disableEditingAds', 'disabled', '') ||
    isTokenCreateBlocked() ||
    (!runtimeIsMainAdmin && !!currentUserIpBlocked);
}

function punishmentEntryValue(entry) {
  if (entry && typeof entry === 'object') return String(entry.value || entry.token || entry.ip || entry.telegramId || '').trim();
  return String(entry || '').trim();
}
function findPunishmentEntry(arrayName, value) {
  const normalized = String(value || '').trim();
  return runtimeArray(arrayName, []).find(entry => punishmentEntryValue(entry) === normalized) || null;
}
function getPunishmentReason(arrayName, value) {
  const entry = findPunishmentEntry(arrayName, value);
  return entry && typeof entry === 'object' ? String(entry.reason || '').trim() : '';
}
function getPunishmentAdminName(arrayName, value) {
  const entry = findPunishmentEntry(arrayName, value);
  return entry && typeof entry === 'object' ? String(entry.adminName || '').trim() : '';
}
let cachedClientIp = '';
function isIpAddressValue(value) {
  const ip = String(value || '').trim();
  if (!ip) return false;
  const ipv4 = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(ip) && ip.split('.').every(part => Number(part) >= 0 && Number(part) <= 255);
  const ipv6 = ip.includes(':') && /^[0-9a-f:]+$/i.test(ip);
  return ipv4 || ipv6;
}
function inferCreateRestrictionType(entry) {
  const explicit = String(entry && typeof entry === 'object' ? entry.type || '' : '').trim();
  if (['token', 'telegramId', 'ip'].includes(explicit)) return explicit;
  const value = punishmentEntryValue(entry);
  if (isIpAddressValue(value)) return 'ip';
  if (/^\d{4,}$/.test(value)) return 'telegramId';
  return 'token';
}
function getSavedUserAPIs() {
  let stored = null;
  try {
    const raw = localStorage.getItem('userAPIs');
    if (!raw) return [];
    try { stored = JSON.parse(raw); } catch (_) { stored = raw; }
  } catch (_) { return []; }
  const found = new Set();
  const collect = value => {
    if (typeof value === 'string') {
      value.split(/[\s,;]+/).map(item => item.trim()).filter(isIpAddressValue)
        .forEach(ip => found.add(ip.toLowerCase()));
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(collect);
      return;
    }
    if (value && typeof value === 'object') {
      Object.entries(value).forEach(([key, item]) => {
        if (/^(ip|address|api|userapi)$/i.test(key) && typeof item === 'string') collect(item);
        else if (typeof item === 'object') collect(item);
        else if (typeof item === 'string' && isIpAddressValue(item)) collect(item);
      });
    }
  };
  collect(stored);
  return Array.from(found);
}
function findCreateRestrictionEntry() {
  const token = String(localStorage.getItem(LS.token) || '').trim();
  const telegramId = String(
    window.Telegram?.WebApp?.initDataUnsafe?.user?.id ||
    tg?.initDataUnsafe?.user?.id || ''
  ).trim();
  const savedIPs = new Set(getSavedUserAPIs().map(ip => String(ip).trim().toLowerCase()));
  if (cachedClientIp) savedIPs.add(String(cachedClientIp).trim().toLowerCase());

  return runtimeArray('BlockCreateAds', []).find(entry => {
    const value = punishmentEntryValue(entry);
    if (!value) return false;
    const type = inferCreateRestrictionType(entry);
    if (type === 'token') return !!token && value === token;
    if (type === 'telegramId') return !!telegramId && value === telegramId;
    // Администратор 5-го уровня может выдать IP-бан, совпадающий с его
    // собственным адресом, но это ограничение не должно затрагивать его аккаунт.
    if (type === 'ip') return !runtimeIsMainAdmin && savedIPs.has(value.toLowerCase());
    return false;
  }) || null;
}
function isTokenCreateBlocked() {
  // IP restrictions must also apply to ad-creation and editing checks,
  // not only to the full-account blocking screen.
  return !!findCreateRestrictionEntry() || (!runtimeIsMainAdmin && !!currentUserIpBlocked);
}

function isTokenFullyBlocked() {
  const token = localStorage.getItem(LS.token);
  return !!findPunishmentEntry('BanForever', token);
}

function isCreateAdsDisabledGlobally() {
  return isRuntimeValue('disableCreateAds2', 'disabled', disableCreateAds) ||
    isTokenCreateBlocked() ||
    (!runtimeIsMainAdmin && !!currentUserIpBlocked);
}

function isTelegramIdBlocked() {
  const telegramId = String(tg?.initDataUnsafe?.user?.id || '');
  return telegramId && !!findPunishmentEntry('BlockedUsersTelegramID', telegramId);
}

// Resolve the public IP only when an explicit history event needs to be recorded.
let cachedClientIpValue = null;
let cachedClientIpAt = 0;
let clientIpRequest = null;
async function getClientIp(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedClientIpValue && now - cachedClientIpAt < 5 * 60 * 1000) {
    saveUserAPI(cachedClientIpValue);
    return cachedClientIpValue;
  }
  if (clientIpRequest) return clientIpRequest;
  clientIpRequest = (async () => {
    const endpoints = [
      async () => {
        const response = await fetch('https://api.ipify.org?format=json', { cache: 'no-store' });
        if (!response.ok) throw new Error('ipify failed');
        return (await response.json()).ip;
      },
      async () => {
        const response = await fetch('https://api64.ipify.org?format=json', { cache: 'no-store' });
        if (!response.ok) throw new Error('ipify64 failed');
        return (await response.json()).ip;
      },
      async () => {
        const response = await fetch('https://www.cloudflare.com/cdn-cgi/trace', { cache: 'no-store' });
        if (!response.ok) throw new Error('Cloudflare trace failed');
        const trace = await response.text();
        return (trace.match(/^ip=(.+)$/m) || [])[1] || '';
      }
    ];
    try {
      for (const getIp of endpoints) {
        try {
          const ip = String(await getIp() || '').trim();
          if (isIpAddressValue(ip)) {
            cachedClientIpValue = ip;
            cachedClientIpAt = Date.now();
            // Persist every successfully detected public IP so /sban can
            // match both the current address and addresses used previously.
            saveUserAPI(ip);
            return ip;
          }
        } catch (_) {}
      }
      return cachedClientIpValue;
    } finally { clientIpRequest = null; }
  })();
  return clientIpRequest;
}
async function isIpBlocked() {
  const currentIp = await getClientIp();
  if (currentIp) cachedClientIp = currentIp;

  // An IP ban applies both to the current public IP and to every IP
  // retained in localStorage.userAPIs on this device.
  const candidateIPs = new Set(
    getSavedUserAPIs()
      .concat(currentIp || [])
      .map(ip => String(ip || '').trim().toLowerCase())
      .filter(Boolean)
  );
  if (!candidateIPs.size) return false;

  return runtimeArray('BlockedUsersIPadresses', []).some(entry => {
    const value = punishmentEntryValue(entry).toLowerCase();
    const explicitIp = entry && typeof entry === 'object'
      ? String(entry.ip || '').trim().toLowerCase()
      : '';
    return candidateIPs.has(value) || (!!explicitIp && candidateIPs.has(explicitIp));
  });
}
function saveUserAPI(ip) {
  const normalized = String(ip || '').trim().toLowerCase();
  if (!isIpAddressValue(normalized)) return getSavedUserAPIs();
  try {
    const saved = getSavedUserAPIs();
    if (!saved.includes(normalized)) {
      saved.push(normalized);
      localStorage.setItem('userAPIs', JSON.stringify(saved));
    }
    return saved;
  } catch (error) {
    console.warn('Не удалось сохранить IP в localStorage.userAPIs:', error);
    return getSavedUserAPIs();
  }
}
async function recordCurrentIpHistory(trigger) {
  try {
    const ip = await getClientIp();
    if (ip && window.BuyAdWarnings?.recordIpHistory) await window.BuyAdWarnings.recordIpHistory(ip, trigger);
  } catch (error) { console.warn('Не удалось записать историю IP:', error); }
}
const IP_ENTRY_HISTORY_KEY = 'buyAdIpEntryHistoryAt';
const IP_ENTRY_HISTORY_INTERVAL = 5 * 60 * 1000;

function updateBlockedSubtitle(reason, lang) {
  const subtitle = $('screen-blocked')?.querySelector('.card__subtitle');
  if (!subtitle) return;

  if (reason === 'telegram') {
    subtitle.dataset.i18n = 'blockedSubtitleTelegram';
    subtitle.textContent = i18n[lang].blockedSubtitleTelegram || 'Your Telegram ID is blocked in the app';
  } else if (reason === 'ip') {
    subtitle.dataset.i18n = 'blockedSubtitleIp';
    subtitle.textContent = i18n[lang].blockedSubtitleIp || 'Your IP address is blocked in the app';
  } else {
    subtitle.dataset.i18n = 'blockedSubtitle';
    subtitle.textContent = i18n[lang].blockedSubtitle || 'You have been blocked';
  }
}

let specialModalType = null;
let currentUserIpBlocked = false;
let currentBlockedDetails = null;

function getAppealInfoStorageKey() {
  const telegramId = String(tg?.initDataUnsafe?.user?.id || 'unknown');
  const details = currentBlockedDetails || {};
  const entry = details.entry && typeof details.entry === 'object' ? details.entry : {};
  const identity = entry.id || entry.punishmentId || entry.createdAt || entry.created_at ||
    entry.issuedAt || entry.issued_at || entry.date || entry.timestamp ||
    entry.value || entry.token || entry.telegramId || entry.ip || '';
  return 'buyAdAppealInfo_' + telegramId + '_' + String(details.type || 'account') + '_' + encodeURIComponent(String(identity || JSON.stringify(entry)));
}

function readAppealInfo() {
  try {
    const raw = localStorage.getItem(getAppealInfoStorageKey());
    return raw ? JSON.parse(raw) : null;
  } catch (_) { return null; }
}

function openAppealInfoModal(info = readAppealInfo()) {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const ru = lang === 'ru';
  if (!info || !info.appealNumber) return openAppealModal();
  const body = document.createElement('div');
  body.style.display = 'grid';
  body.style.gap = '14px';
  const rows = [
    ['✓', ru ? 'Статус' : 'Status', ru ? 'Апелляция подана' : 'Appeal submitted'],
    ['🕒', ru ? 'Дата подачи' : 'Submitted', formatAppealSubmittedAt(info.submittedAt, lang)],
    ['🔢', ru ? 'Номер апелляции' : 'Appeal number', String(info.appealNumber)]
  ];
  rows.forEach(([icon, label, value]) => {
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.alignItems = 'center';
    row.style.gap = '10px';
    const iconEl = document.createElement('span');
    iconEl.textContent = icon;
    const content = document.createElement('div');
    content.style.flex = '1';
    content.style.minWidth = '0';
    content.style.userSelect = 'text';
    content.style.webkitUserSelect = 'text';
    const title = document.createElement('div');
    title.className = 'muted';
    title.textContent = label;
    const text = document.createElement('strong');
    text.textContent = value;
    text.style.userSelect = 'text';
    text.style.webkitUserSelect = 'text';
    content.append(title, text);

    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.className = 'btn btn--ghost';
    copyButton.textContent = ru ? 'Копировать' : 'Copy';
    copyButton.setAttribute('aria-label', (ru ? 'Копировать: ' : 'Copy: ') + label);
    copyButton.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(String(value));
        } else {
          const temporary = document.createElement('textarea');
          temporary.value = String(value);
          temporary.setAttribute('readonly', '');
          temporary.style.position = 'fixed';
          temporary.style.opacity = '0';
          document.body.appendChild(temporary);
          temporary.select();
          const copied = document.execCommand('copy');
          temporary.remove();
          if (!copied) throw new Error('Copy failed');
        }
        const originalLabel = ru ? 'Копировать' : 'Copy';
        copyButton.textContent = ru ? 'Скопировано!' : 'Copied!';
        copyButton.disabled = true;
        showToast(ru ? 'Скопировано' : 'Copied');
        setTimeout(() => {
          if (copyButton.isConnected) {
            copyButton.textContent = originalLabel;
            copyButton.disabled = false;
          }
        }, 3000);
      } catch (_) {
        showToast(ru ? 'Не скопировано' : 'Not copied');
      }
    });
    row.append(iconEl, content, copyButton);
    body.append(row);
  });
  openModal(ru ? 'Информация о моей апелляции' : 'My appeal information', body, [
    { text: ru ? 'Закрыть' : 'Close', class: 'btn btn--primary' }
  ]);
}

function formatAppealSubmittedAt(value, lang) {
  if (!value) return lang === 'ru' ? 'Не указана' : 'Not available';
  const date = new Date(value);
  if (isNaN(date.getTime())) return String(value);
  return date.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-GB', { timeZone: 'Europe/Moscow' });
}

function updateAppealButtonState() {
  const button = $('btn-submit-appeal');
  if (!button) return;
  const ru = (localStorage.getItem(LS.lang) || 'ru') === 'ru';
  const info = readAppealInfo();
  button.disabled = false;
  button.textContent = buyAdUiText(info ? 'Информация о моей апелляции' : 'Подать апелляцию', info ? 'My appeal information' : 'Submit an appeal');
  button.onclick = info ? () => openAppealInfoModal(info) : openAppealModal;
}

function openAppealModal() {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const ru = lang === 'ru';
  const body = document.createElement('div');
  const description = document.createElement('p');
  description.textContent = ru
    ? 'Подробно опишите ситуацию, если хотите. Это необязательно; максимум 500 символов.'
    : 'Describe the situation in detail if you wish. This is optional; maximum 500 characters.';
  const privacy = document.createElement('p');
  privacy.className = 'muted';
  privacy.textContent = ru
    ? 'При отправке также будут переданы Telegram ID, токен, текущий IP и история IP, статистика аккаунта и сведения о блокировке.'
    : 'The submission also includes your Telegram ID, account token, current and historical IP addresses, account statistics, and restriction details.';
  const textarea = document.createElement('textarea');
  textarea.id = 'appeal-explanation';
  textarea.maxLength = 500;
  textarea.rows = 5;
  textarea.style.width = '100%';
  textarea.style.boxSizing = 'border-box';
  textarea.placeholder = ru ? 'Ваше объяснение (необязательно)…' : 'Your explanation (optional)…';
  const counter = document.createElement('div');
  counter.className = 'muted';
  counter.style.textAlign = 'right';
  counter.textContent = '0/500';
  textarea.addEventListener('input', () => { counter.textContent = textarea.value.length + '/500'; });
  body.append(description, privacy, textarea, counter);
  openModal(
    ru ? 'Подать апелляцию' : 'Submit an appeal',
    body,
    [
      { text: ru ? 'Отмена' : 'Cancel', class: 'btn btn--ghost' },
      { text: ru ? 'Отправить' : 'Submit', class: 'btn btn--primary', onClick: () => submitBlockedAppeal(textarea.value) }
    ]
  );
  setTimeout(() => textarea.focus(), 0);
}

async function submitBlockedAppeal(explanation) {
  explanation = String(explanation || '');
  if (explanation.length > 500) {
    const ru = (localStorage.getItem(LS.lang) || 'ru') === 'ru';
    showToast(ru ? 'Объяснение не должно превышать 500 символов.' : 'The explanation must not exceed 500 characters.');
    return;
  }
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const ru = lang === 'ru';
  const preloader = $('preloader');
  const preloaderText = preloader?.querySelector('.preloader__text');
  const submitButton = $('btn-submit-appeal');
  if (submitButton) submitButton.disabled = true;
  if (preloader) {
    if (preloaderText) preloaderText.textContent = ru ? 'Подача апелляции…' : 'Submitting appeal…';
    preloader.hidden = false;
    preloader.style.display = 'flex';
  }
  try {
    const userIp = cachedClientIp || await getClientIp() || '';
    const token = String(localStorage.getItem(LS.token) || '');
    const telegramId = String(tg?.initDataUnsafe?.user?.id || '');
    const result = await window.BuyAdPrivateData.call('submitAppeal', {
      explanation,
      userIp,
      userIPs: getSavedUserAPIs(),
      adsCount: localStorage.getItem('adsCount') ?? 'Не удалось получить',
      crystals: localStorage.getItem('crystals') ?? 'Не удалось получить',
      warningsCount: runtimeArray('UserWarnings', []).length,
      blockedType: currentBlockedDetails?.type || '',
      blockedEntry: currentBlockedDetails?.entry || null,
      telegramId
    });
    if (!result || result.ok !== true) throw new Error(result?.error || (ru ? 'Не удалось отправить апелляцию.' : 'Could not submit the appeal.'));
    const appealNumber = String(result.appealNumber || '');
    const appealInfo = { appealNumber, submittedAt: result.submittedAt || new Date().toISOString() };
    localStorage.setItem(getAppealInfoStorageKey(), JSON.stringify(appealInfo));
    openAppealInfoModal(appealInfo);
    updateAppealButtonState();
  } catch (error) {
    openModal(ru ? 'Ошибка отправки' : 'Submission error', String(error?.message || error), [
      { text: ru ? 'Закрыть' : 'Close', class: 'btn btn--primary' }
    ]);
    if (submitButton) submitButton.disabled = false;
  } finally {
    if (preloader) {
      preloader.hidden = true;
      preloader.style.display = 'none';
    }
  }
}

function renderBlockedScreenDetails(lang = localStorage.getItem(LS.lang) || 'ru') {
  const details = currentBlockedDetails;
  if (!details) return;
  const entry = details.entry && typeof details.entry === 'object' ? details.entry : {};
  const ru = lang === 'ru';
  const typeEl = $('blocked-type');
  if (typeEl) typeEl.textContent = details.type === 'ip' ? 'IP' : details.type === 'telegram' ? 'Telegram ID' : (ru ? 'Аккаунт' : 'Account');
  const durationEl = $('blocked-duration');
  if (durationEl) durationEl.textContent = formatPunishmentDuration(details.entry, lang);
  const reasonEl = $('blocked-reason');
  const reasonBox = $('blocked-reason-box');
  if (reasonEl && reasonBox) {
    reasonEl.textContent = details.reason || (ru ? 'Причина не указана.' : 'No reason provided.');
    reasonBox.hidden = false;
  }
  const blockedByRow = $('blocked-by-admin-row');
  const blockedByEl = $('blocked-by-admin');
  if (blockedByRow && blockedByEl) {
    const hiddenName = entry.adminNameHidden === true;
    const displayName = hiddenName
      ? (i18n[lang]?.adminNameHidden || (ru ? 'Скрыто' : 'Hidden'))
      : (details.adminName || (ru ? 'Администратор' : 'Administrator'));
    blockedByEl.textContent = displayName;
    blockedByRow.hidden = false;
  }
  const formatDate = value => {
    if (value == null || value === '') return '';
    let date;
    if (typeof value === 'number' || /^\\d{10,13}$/.test(String(value))) {
      const number = Number(value);
      date = new Date(number < 1e12 ? number * 1000 : number);
    } else date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  };
  const issued = formatDate(entry.createdAt || entry.created_at || entry.issuedAt || entry.issued_at || entry.date || entry.timestamp);
  const expires = formatDate(entry.expiresAt || entry.expires_at || entry.until);
  const issuedRow = $('blocked-issued-row');
  if (issuedRow) { issuedRow.hidden = !issued; if (issued) $('blocked-issued').textContent = issued; }
  const expiresRow = $('blocked-expires-row');
  if (expiresRow) { expiresRow.hidden = !expires; if (expires) $('blocked-expires').textContent = expires; }
}

function showSpecialModal(title, body, type) {
  openModal(title, body, [], {
    onClose: () => {
      specialModalType = null;
    }
  });
  const closeBtn = $('modal-close');
  if (closeBtn) closeBtn.hidden = true;
  specialModalType = type;
}

function showAppUnavailableModal(lang) {
  if (specialModalType === 'offline') return;
  showSpecialModal(i18n[lang].attentionTitle || 'Внимание', i18n[lang].appUnavailable || 'Приложение временно недоступно.', 'appUnavailable');
}

function hideAppUnavailableModal() {
  if (specialModalType !== 'appUnavailable') return;
  const closeBtn = $('modal-close');
  if (closeBtn) closeBtn.hidden = false;
  closeModal();
}

function showOfflineModal() {
  showSpecialModal('Нет подключения к интернету!', 'Подключитесь к интернету чтобы продолжить!', 'offline');
}

function hideOfflineModal() {
  if (specialModalType !== 'offline') return;
  const closeBtn = $('modal-close');
  if (closeBtn) closeBtn.hidden = false;
  closeModal();
}

function updateOnlineStatus() {
  if (!navigator.onLine) {
    showOfflineModal();
  } else {
    hideOfflineModal();
  }
}

function setBlockedMainMenuControls(disabled) {
  const ids = ['btn-open-settings', 'nav-create', 'nav-myads', 'nav-crystals', 'nav-referral'];
  const tokenBlocked = isTokenFullyBlocked();
  const telegramBlocked = isTelegramIdBlocked();
  const ipBlocked = !!currentUserIpBlocked;
  const warningBlocked = !!window.BuyAdWarnings?.isAccessLocked?.();
  const shouldDisable = !!disabled || tokenBlocked || telegramBlocked || ipBlocked || warningBlocked;
  ids.forEach(id => {
    const element = $(id);
    if (!element) return;
    if (shouldDisable) {
      if (element.dataset.blockedAccessWasDisabled === undefined) {
        element.dataset.blockedAccessWasDisabled = element.disabled ? 'true' : 'false';
      }
      element.disabled = true;
      element.dataset.blockedAccessDisabled = 'true';
      element.setAttribute('aria-disabled', 'true');
    } else if (element.dataset.blockedAccessDisabled === 'true') {
      element.disabled = element.dataset.blockedAccessWasDisabled === 'true';
      delete element.dataset.blockedAccessDisabled;
      delete element.dataset.blockedAccessWasDisabled;
      element.removeAttribute('aria-disabled');
    }
  });
}
window.setBlockedMainMenuControls = setBlockedMainMenuControls;

async function applyRuntimeBlockings() {
  cachedClientIp = await getClientIp() || cachedClientIp;
  if (isAdminRestrictionActive('uclose')) {
    try { tg?.close(); } catch (_) {}
    hideAllScreens();
    showAppUnavailableModal(localStorage.getItem(LS.lang) || 'ru');
    return;
  }
  applyAdminFeatureRestrictions();
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const token = localStorage.getItem(LS.token);
  const isTokenBan = isTokenFullyBlocked();
  const isCreateBan = isTokenCreateBlocked();
  const isTelegramBan = isTelegramIdBlocked();
  // Root admin (level 5) is exempt from IP bans, including when getAdminData returns the full ban registry.
  const isIpBan = runtimeIsMainAdmin ? false : await isIpBlocked();

  const blockedByIpOrTelegram = isTelegramBan || isIpBan;
  const anyBlocked = isTokenBan || blockedByIpOrTelegram;

  const createAdsDisabledGlobally = isCreateAdsDisabledGlobally();
  currentUserIpBlocked = isIpBan;
  setBlockedMainMenuControls(anyBlocked);
  if ($('nav-create')) {
    $('nav-create').disabled = false;
  }
  if ($('btn-create-ad')) {
    $('btn-create-ad').disabled = false;
  }
  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.disabled = false;
  });
  // Reapply after legacy reset logic so no menu action is re-enabled for a banned user.
  setBlockedMainMenuControls(anyBlocked);

  if (anyBlocked) {
    hideAllScreens();
    show($('screen-blocked'));
    if ($('btn-open-settings')) {
      $('btn-open-settings').hidden = true;
    }
    if (tg?.SettingsButton) {
      tg.SettingsButton.hide();
    }
    let punishmentReason = '', punishmentAdminName = '';
    if (isTokenBan) {
      updateBlockedSubtitle('token', lang); $('user-token-blocked').textContent = token || '—'; updateBlockedTelegramId();
      punishmentReason = getPunishmentReason('BanForever', token);
      punishmentAdminName = getPunishmentAdminName('BanForever', token);
    } else if (isTelegramBan) {
      const telegramId = String(tg?.initDataUnsafe?.user?.id || '');
      updateBlockedSubtitle('telegram', lang); $('user-token-blocked').textContent = token || '—'; updateBlockedTelegramId(telegramId);
      punishmentReason = getPunishmentReason('BlockedUsersTelegramID', telegramId);
      punishmentAdminName = getPunishmentAdminName('BlockedUsersTelegramID', telegramId);
    } else if (isIpBan) {
      updateBlockedSubtitle('ip', lang); $('user-token-blocked').textContent = token || '—'; updateBlockedTelegramId();
      const blockedIPs = runtimeArray('BlockedUsersIPadresses', []);
      // The ban may match the live IP even when userAPIs is empty or stale.
      const candidateIPs = Array.from(new Set(
        getSavedUserAPIs().concat(cachedClientIp || []).map(ip => String(ip || '').trim().toLowerCase()).filter(Boolean)
      ));
      const matchedEntry = blockedIPs.find(entry => {
        const value = punishmentEntryValue(entry).toLowerCase();
        const explicitIp = entry && typeof entry === 'object' ? String(entry.ip || '').trim().toLowerCase() : '';
        return candidateIPs.includes(value) || (explicitIp && candidateIPs.includes(explicitIp));
      }) || null;
      punishmentReason = matchedEntry && typeof matchedEntry === 'object'
        ? String(matchedEntry.reason || matchedEntry.reasonText || matchedEntry.description || '').trim() : '';
      punishmentAdminName = matchedEntry && typeof matchedEntry === 'object'
        ? String(matchedEntry.adminName || matchedEntry.admin_name || matchedEntry.issuedBy || '').trim() : '';
    }
    const punishmentEntry = isTokenBan
      ? findPunishmentEntry('BanForever', token)
      : isTelegramBan
        ? findPunishmentEntry('BlockedUsersTelegramID', String(tg?.initDataUnsafe?.user?.id || ''))
        : isIpBan
          ? (runtimeArray('BlockedUsersIPadresses', []).find(entry => {
              const candidates = getSavedUserAPIs().concat(cachedClientIp || []).map(ip => String(ip || '').trim().toLowerCase());
              return candidates.includes(punishmentEntryValue(entry).toLowerCase()) ||
                (entry && typeof entry === 'object' && candidates.includes(String(entry.ip || '').trim().toLowerCase()));
            }) || null)
          : null;
    currentBlockedDetails = { reason: punishmentReason, adminName: punishmentAdminName, entry: punishmentEntry, type: isIpBan ? 'ip' : isTelegramBan ? 'telegram' : 'token' };
    renderBlockedScreenDetails(lang);
    const appealButton = $('btn-submit-appeal');
    if (appealButton) {
      updateAppealButtonState();
    }
    
    $('btn-copy-token-blocked').onclick = () => {
      copyTextCompat(token || '—').then(() => {
        const span = $('btn-copy-token-blocked').querySelector('span');
        if (span) {
          span.textContent = i18n[lang].copied;
          setTimeout(() => { span.textContent = i18n[lang].copy; }, 3000);
        }
      }).catch(() => {
        openModal(i18n[lang].failedToCopy, '');
      });
    };
    document.querySelectorAll('#blocked-lang-buttons .seg').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('#blocked-lang-buttons .seg').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        const langVal = b.dataset.value;
        localStorage.setItem(LS.lang, langVal);
        applyLang(langVal);
        renderBlockedScreenDetails(langVal);
      };
    });
    setBlockedMainMenuControls(true);
    return true;
  }
  setBlockedMainMenuControls(false);
  return false;
}

let admin2ConfigPollTimer = null;
let admin2ConfigLoadPromise = null;
async function pollAdmin2Config() {
  if (!admin2ConfigLoadPromise) {
    admin2ConfigLoadPromise = loadAdmin2Config().finally(() => { admin2ConfigLoadPromise = null; });
  }
  await admin2ConfigLoadPromise;
  if (!admin2ConfigPollTimer) {
    admin2ConfigPollTimer = setInterval(() => {
      if (!admin2ConfigLoadPromise) {
        admin2ConfigLoadPromise = loadAdmin2Config().finally(() => { admin2ConfigLoadPromise = null; });
      }
    }, 60000);
  }
}

function applyLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang]?.[key]) {
      el.textContent = i18n[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[lang]?.[key]) {
      el.placeholder = i18n[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    if (i18n[lang]?.[key]) el.title = i18n[lang][key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    if (i18n[lang]?.[key]) el.setAttribute('aria-label', i18n[lang][key]);
  });
  document.title = i18n[lang].appTitle;
  const reviewBack = $('back-from-review-ads');
  if (reviewBack) reviewBack.setAttribute('aria-label', i18n[lang].reviewBack || (lang === 'ru' ? 'Назад' : 'Back'));
  if (window.BuyAdWarnings?.applyLanguage) window.BuyAdWarnings.applyLanguage(lang);
  if (window.BuyAdRefreshReferralLanguage) window.BuyAdRefreshReferralLanguage();
  if (! $('screen-main').hidden) showMainMenu();
  window.dispatchEvent(new Event('buyad:language-changed'));
  if (! $('screen-crystals').hidden) loadCrystals();
  if (! $('screen-myads').hidden) loadMyAds();
  if (! $('screen-settings').hidden) {
    // Initialize token display in settings
    initTokenDisplay();
    initTelegramIdDisplay();  }
  if (! $('screen-create').hidden) {
    const span = $('btn-create-ad').querySelector('span');
    span.dataset.i18n = editMode ? 'saveChanges' : 'createBtn';
    span.textContent = i18n[lang][editMode ? 'saveChanges' : 'createBtn'];
  }
  if (!$('screen-blocked').hidden) {
    renderBlockedScreenDetails(lang);
    updateBlockedTelegramId(String(tg?.initDataUnsafe?.user?.id || ''));
    document.querySelectorAll('#blocked-lang-buttons .seg').forEach(button => {
      button.classList.toggle('active', button.dataset.value === lang);
    });
  }
}

// Translate dynamically-created controls that carry localization keys, without re-running screen loaders.
if (!window.__buyAdLocalizedNodesObserverInstalled) {
  window.__buyAdLocalizedNodesObserverInstalled = true;
  const translateLocalizedNode = (root, lang = localStorage.getItem(LS.lang) || 'ru') => {
    if (!root || !i18n[lang]) return;
    const nodes = [];
    if (root.nodeType === 1) {
      if (root.matches('[data-i18n], [data-i18n-placeholder], [data-i18n-title], [data-i18n-aria]')) nodes.push(root);
      root.querySelectorAll?.('[data-i18n], [data-i18n-placeholder], [data-i18n-title], [data-i18n-aria]').forEach(el => nodes.push(el));
    }
    nodes.forEach(el => {
      const dict = i18n[lang];
      if (el.dataset.i18n && dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
      if (el.dataset.i18nPlaceholder && dict[el.dataset.i18nPlaceholder]) el.placeholder = dict[el.dataset.i18nPlaceholder];
      if (el.dataset.i18nTitle && dict[el.dataset.i18nTitle]) el.title = dict[el.dataset.i18nTitle];
      if (el.dataset.i18nAria && dict[el.dataset.i18nAria]) el.setAttribute('aria-label', dict[el.dataset.i18nAria]);
    });
  };
  const localizedObserver = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) translateLocalizedNode(node);
    }));
  });
  if (document.body) localizedObserver.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('buyad:language-changed', () => translateLocalizedNode(document.body));
}
/* ========== USER TOKEN / ID (исправленный) ========== */
function generateRandomString(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

let telegramUserId = tg?.initDataUnsafe?.user?.id;
let hasTelegramId = !!telegramUserId; // Отслеживаем, был ли реальный Telegram ID

// Если Telegram ID недоступен, используем сгенерированный ID (fallback)
if (!telegramUserId) {
  if (!localStorage.getItem('fallbackUserId')) {
    localStorage.setItem('fallbackUserId', generateRandomString(12));
  }
  telegramUserId = localStorage.getItem('fallbackUserId');
}

console.log('User ID:', telegramUserId);
console.log('Has Telegram ID:', hasTelegramId);

// Инициализируем TOKEN
if (!localStorage.getItem(LS.token)) {
  localStorage.setItem(LS.token, generateRandomString(16));
}

const USER_TOKEN = localStorage.getItem(LS.token);

// Функция для получения текущего ID пользователя
// Приоритет: Telegram ID > fallback ID
function getUserID() {
  if (telegramUserId) {
    return String(telegramUserId); // Преобразуем в строку для консистентности
  }
  return localStorage.getItem('fallbackUserId');
}

/* ========== SESSION MANAGEMENT ========== */
const SESSION_LS_KEY = 'device_session_id';
let sessionCheckIntervalId = null;

// Генерация уникального session_id для этого устройства
function generateSessionId() {
  return generateRandomString(24);
}

// Записать session_id на GAS (action: "write")
async function writeSessionToGAS(userID, sessionId) {
  if (isGasDisabled()) return true; // Пропускаем если GAS отключены
  try {
    const response = await fetch(GAS_SESSION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'write',
        userID: userID,
        session_id: sessionId
      })
    });
    const text = await response.text();
    console.log('Session write response:', text);
    return text === 'Session ID written successfully';
  } catch (e) {
    console.error('Failed to write session to GAS:', e);
    return false;
  }
}

// Проверить session_id на GAS (action: "check")
async function checkSessionOnGAS(userID, sessionId) {
  if (isGasDisabled()) return 'No changes'; // Пропускаем если GAS отключены
  try {
    const response = await fetch(GAS_SESSION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'check',
        userID: userID,
        session_id: sessionId
      })
    });
    const text = await response.text();
    console.log('Session check response:', text);
    return text;
  } catch (e) {
    console.error('Failed to check session on GAS:', e);
    return 'No changes'; // В случае ошибки не показываем модал
  }
}

// Инициализировать сессию при загрузке
async function initializeSession() {
  try {
    const userID = getUserID();
    let sessionId = localStorage.getItem(SESSION_LS_KEY);
    
    // Если session_id не существует, генерируем новый
    if (!sessionId) {
      sessionId = generateSessionId();
      localStorage.setItem(SESSION_LS_KEY, sessionId);
      console.log('New session created:', sessionId);
    }
    
    // Записываем/обновляем session_id на GAS
    const writeSuccess = await writeSessionToGAS(userID, sessionId);
    if (writeSuccess) {
      console.log('Session initialized successfully');
      // Начинаем периодическую проверку
      startSessionMonitoring();
    }
  } catch (e) {
    console.error('Failed to initialize session:', e);
  }
}

// Запустить периодическую проверку сессии
function startSessionMonitoring() {
  // Проверяем каждые 5 секунд
  sessionCheckIntervalId = setInterval(async () => {
    try {
      const userID = getUserID();
      const sessionId = localStorage.getItem(SESSION_LS_KEY);
      
      if (!sessionId) return;
      
      const checkResult = await checkSessionOnGAS(userID, sessionId);
      
      // Если session изменился - показываем модал
      if (checkResult === 'Session has been changed') {
        console.warn('Session changed detected! Another device connected.');
        stopSessionMonitoring();
        showSessionChangedModal();
      }
    } catch (e) {
      console.error('Error during session monitoring:', e);
    }
  }, 10000);
}

// Остановить периодическую проверку
function stopSessionMonitoring() {
  if (sessionCheckIntervalId !== null) {
    clearInterval(sessionCheckIntervalId);
    sessionCheckIntervalId = null;
  }
}

// Показать модал о смене устройства
function showSessionChangedModal() {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const title = SESSION_I18N[lang]?.sessionChangedTitle || 'Connection interrupted';
  const text = SESSION_I18N[lang]?.sessionChangedText || 'Another device has connected to your account';
  const btnText = SESSION_I18N[lang]?.sessionRestartBtn || 'Restart app';
  
  openModal(title, text, [
    {
      text: btnText,
      class: 'btn btn--primary',
      onClick: () => {
        window.location.reload();
      }
    }
  ]);
  
  // Запретить закрытие модала кликом на крестик
  const closeBtn = $('modal-close');
  if (closeBtn) closeBtn.hidden = true;
}

/* ========== THEME ========== */
function getAutomaticTheme() {
  // Используем локальное время устройства пользователя: светлая тема с 07:00 до 18:59.
  const hour = new Date().getHours();
  return hour >= 7 && hour < 19 ? 'light' : 'dark';
}

function applyTheme(theme) {
  document.body.classList.remove('theme-dark', 'theme-light');
  let resolvedTheme = theme;
  if (theme === 'auto') {
    resolvedTheme = getAutomaticTheme();
  } else if (theme === 'system' || !theme) {
    resolvedTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.body.classList.add(resolvedTheme === 'light' ? 'theme-light' : 'theme-dark');
}

// Автотема обновляется по местному времени, в том числе после возврата на вкладку/в приложение.
let automaticThemeInterval = null;
function syncAutomaticTheme() {
  if ((localStorage.getItem(LS.theme) || 'system') === 'auto') {
    applyTheme('auto');
  }
}
function startAutomaticThemeSync() {
  if (automaticThemeInterval) clearInterval(automaticThemeInterval);
  automaticThemeInterval = setInterval(syncAutomaticTheme, 60000);
}
startAutomaticThemeSync();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) syncAutomaticTheme();
});

/* ========== CHECK USER STATUS (локально) ========== */
async function checkUserStatus(isAdmin) {
  const userID = getUserID();
  const token = localStorage.getItem(LS.token);
  const lang = localStorage.getItem(LS.lang) || 'ru';
  showPreloader();
  try {
    console.log('Checking user status - token:', token, 'blockInApp:', blockInApp);
    // Проверяем только blockInApp (полная блокировка приложения)
    const isBlockedInApp = blockInApp.includes(token);
    console.log('Is blocked in app:', isBlockedInApp);
    if (isBlockedInApp) {
      hideAllScreens();
      show($('screen-blocked'));
      const blockedByEl = $('blocked-by-admin');
      if (blockedByEl) {
        blockedByEl.textContent = (lang === 'ru' ? 'Заблокировал админ: ' : 'Blocked by admin: ') + (lang === 'ru' ? 'Администратор' : 'Administrator');
        blockedByEl.hidden = false;
      }
      $('user-token-blocked').textContent = token || '—';
      updateBlockedTelegramId();
      
      $('btn-copy-token-blocked').onclick = () => {
        copyTextCompat(token || '—').then(() => {
          const span = $('btn-copy-token-blocked').querySelector('span');
          span.textContent = i18n[lang].copied;
          setTimeout(() => { span.textContent = i18n[lang].copy; }, 3000);
        }).catch(() => {
          openModal(i18n[lang].failedToCopy, '');
        });
      };
      document.querySelectorAll('#blocked-lang-buttons .seg').forEach(b => {
        b.onclick = () => {
          document.querySelectorAll('#blocked-lang-buttons .seg').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          const langVal = b.dataset.value;
          localStorage.setItem(LS.lang, langVal);
          applyLang(langVal);
        };
      });
      return false;
    }
    return true;
  } finally {
    hidePreloader();
  }
}

/* ========== CHECK APP OPEN (локально) ========== */
function checkAppOpen(isAdmin) {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (isAppClosed() && !isAdmin) {
    hideAllScreens();
    showAppUnavailableModal(lang);
    return false;
  }
  if (specialModalType === 'appUnavailable') {
    hideAppUnavailableModal();
  }
  return true;
}

/* ========== FIRST ENTRY ========== */
function firstEntry(lang) {
  localStorage.setItem(LS.lang, lang);
  localStorage.setItem(LS.token, rand(16));
  window.BuyAdUserStatistics?.recordLogin(true).catch(error => console.warn('Не удалось записать регистрацию в архив статистики:', error));
  localStorage.setItem('crystals', '50');
  localStorage.setItem('adsCount', '0');
  const pre = document.createElement('pre');
  pre.className = 'rules__text';
  pre.innerHTML = RULES_TEXT[lang];
  openModal(i18n[lang].rulesTitle, pre, [
    { text: i18n[lang].rulesAcceptBtn || 'OK' }
  ]);
  applyLang(lang);
  showMainMenu();
  // Загружаем список реклам после первого входа.
  loadMyAds(true, 'app_entry').catch(error => console.warn('Не удалось загрузить список реклам:', error));
}

/* ========== MAIN MENU ========== */
let currentCrystals = 0;

async function updateAdsCount() {
  if (isGasDisabled()) {
    $('ads-count').textContent = localStorage.getItem('adsCount') || 0;
    return;
  }
  try {
    // Fetch pending and all ads, then count only non-rejected ads + pending
    const userID = getUserID();
    const [pendingRes, approvedRes] = await Promise.all([
      fetch(`${GAS_SYS_URL}?action=getMyPending&userID=${userID}`),
      fetch(`${GAS_ADS_URL}?action=getMyAds&userID=${userID}`)
    ]);
    const pending = await pendingRes.json();
    const approved = await approvedRes.json();
    // approved may include ads with status 'rejected' — exclude them
    const approvedCount = Array.isArray(approved) ? approved.filter(a => (a.status || 'approved') !== 'rejected').length : 0;
    const count = (Array.isArray(pending) ? pending.length : 0) + approvedCount;
    $('ads-count').textContent = count;
    localStorage.setItem('adsCount', String(count));
  } catch (e) {
    // Fallback: try legacy endpoint or localStorage
    try {
      const res = await fetch(`${GAS_SYS_URL}?action=getAdsCount&userID=${getUserID()}`);
      const data = await res.json();
      $('ads-count').textContent = data.ads;
      localStorage.setItem('adsCount', data.ads);
    } catch (err) {
      $('ads-count').textContent = localStorage.getItem('adsCount') || 0;
    }
  }
  $('nav-myads').disabled = parseInt(localStorage.getItem('adsCount')) === 0;
}

let pendingCrystalBalanceJump = null;

function recordCrystalBalanceJump(before, after) {
  const delta = after - before;
  if (!Number.isFinite(before) || !Number.isFinite(after) ||
      delta < 10000 || after < Math.max(50000, before * 10)) return;

  pendingCrystalBalanceJump = { before, after, delta };
  flushPendingCrystalBalanceJump();
}

function flushPendingCrystalBalanceJump() {
  if (!pendingCrystalBalanceJump) return;
  if (localStorage.getItem('buyadIpHistoryConsent') !== '2026-12-05-v2' ||
      window.__buyAdConsentAccessAllowed !== true || document.visibilityState !== 'visible') return;
  const mainScreen = $('screen-main');
  const blockedScreen = $('screen-blocked');
  if (!mainScreen || mainScreen.hidden || (blockedScreen && !blockedScreen.hidden)) return;
  const event = pendingCrystalBalanceJump;
  if (!window.BuyAdSecurityTelemetry?.record) return;
  window.BuyAdSecurityTelemetry.record('crystal_balance_jump', event);
  window.BuyAdSecurityTelemetry.flush?.();
  pendingCrystalBalanceJump = null;
}

window.addEventListener('buyad:consent-updated', flushPendingCrystalBalanceJump);
window.addEventListener('buyad:consent-access-changed', flushPendingCrystalBalanceJump);

async function fetchCrystals() {
  if (isGasDisabled()) {
    currentCrystals = 0;
    localStorage.setItem('crystals', '0');
    return 0;
  }
  try {
    const userID = getUserID();
    const res = await fetch(`${GAS_SYS_URL}?action=getUserCrystals&userID=${userID}`);
    const data = await res.json();
    const previousServerCrystals = Number(localStorage.getItem('crystals') ?? currentCrystals ?? 0);
    currentCrystals = Number(data.crystals || 0);
    recordCrystalBalanceJump(previousServerCrystals, currentCrystals);
    localStorage.setItem('crystals', String(currentCrystals));
    return currentCrystals;
  } catch (e) {
    console.warn('Failed to fetch crystals:', e);
    currentCrystals = 0;
    localStorage.setItem('crystals', '0');
    return 0;
  }
}

window.BuyAdRefreshCrystals = async function () {
  currentCrystals = await fetchCrystals();
  if ($('crystals-count')) $('crystals-count').textContent = formatNumber(currentCrystals);
  if ($('crystals-now')) $('crystals-now').textContent = formatNumber(currentCrystals);
  return currentCrystals;
};

async function updateCrystalsInGAS(amount, isAdd = true) {
  if (isGasDisabled()) {
    // Локальный fallback: обновляем только localStorage
    currentCrystals = isAdd ? currentCrystals + amount : currentCrystals - amount;
    localStorage.setItem('crystals', String(currentCrystals));
    return true;
  }
  try {
    const userID = getUserID();
    const action = isAdd ? 'addCrystals' : 'deductCrystals';
    const res = await fetch(`${GAS_SYS_URL}?action=${action}&userID=${userID}&amount=${amount}`);
    const data = await res.json();
    if (data.success) {
      const previousServerCrystals = Number(localStorage.getItem('crystals') ?? currentCrystals ?? 0);
      currentCrystals = Number(data.newCrystals);
      recordCrystalBalanceJump(previousServerCrystals, currentCrystals);
      localStorage.setItem('crystals', String(currentCrystals));
      return true;
    }
    return false;
  } catch (e) {
    console.warn('Failed to update crystals in GAS:', e);
    return false;
  }
}

async function showMainMenu(updateWhat = 'both', accessPrechecked = false) {
  if (isTokenFullyBlocked() || isTelegramIdBlocked() || currentUserIpBlocked || window.BuyAdWarnings?.isAccessLocked?.()) {
    setBlockedMainMenuControls(true);
    hideAllScreens();
    show($('screen-blocked'));
    if ($('btn-open-settings')) $('btn-open-settings').hidden = true;
    if (tg?.SettingsButton) tg.SettingsButton.hide();
    return;
  }
  window.__buyAdConsentAccessAllowed = false;
  window.dispatchEvent(new Event('buyad:consent-access-changed'));
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const token = localStorage.getItem(LS.token);
  const isAdmin = ADMIN_TOKENS.includes(token);

  if (!accessPrechecked) {
    if (!await checkUserStatus(isAdmin)) return;
    if (!checkAppOpen(isAdmin)) return;
    if (await window.BuyAdCheckKickStatus?.()) return;
    if (await applyRuntimeBlockings()) return;
  }

  hideAllScreens();
  show($('screen-main'));
  window.dispatchEvent(new Event('buyad:main-menu-shown'));
  $('nav-admin').hidden = !isAdmin;
  updateAdminLevelBadge();

  // Show cached values immediately. Network refreshes must never delay the main menu.
  if (updateWhat === 'both' || updateWhat === 'ads') {
    const cachedAdsCount = localStorage.getItem('adsCount');
    $('ads-count').textContent = cachedAdsCount == null ? buyAdUiText('Загрузка…', 'Loading…') : formatNumber(Number(cachedAdsCount) || 0);
    updateAdsCount().catch(error => console.warn('Failed to refresh ads count:', error));
  }
  if (updateWhat === 'both' || updateWhat === 'crystals') {
    const cachedCrystals = localStorage.getItem('crystals');
    if (cachedCrystals != null) {
      currentCrystals = Number(cachedCrystals) || 0;
      $('crystals-count').textContent = formatNumber(currentCrystals);
      $('crystals-now').textContent = formatNumber(currentCrystals);
    } else {
      $('crystals-count').textContent = buyAdUiText('Загрузка…', 'Loading…');
      $('crystals-now').textContent = buyAdUiText('Загрузка…', 'Loading…');
    }
    $('nav-crystals').disabled = false;
    fetchCrystals().then(crystals => {
      currentCrystals = crystals;
      $('crystals-count').textContent = formatNumber(currentCrystals);
      $('crystals-now').textContent = formatNumber(currentCrystals);
    }).catch(error => console.warn('Failed to refresh crystals:', error));
  }

  // Локальное отключение создания (после загрузки кристаллов)
  // Проверяем: 1) флаг disableCreateAds 2) забан на создание рекламы
  const isBannedFromAds = banForeverAds.includes(token) || isTokenCreateBlocked();
  $('nav-create').disabled = isCreateAdsDisabledGlobally() || isBannedFromAds;

  // Only open the consent dialog after the main screen and its initial data are ready.
  // All account-level restrictions are rechecked immediately before enabling it.
  const blockedScreen = $('screen-blocked');
  const accessAllowed = !isBannedFromAds &&
    !isTokenFullyBlocked() &&
    !isTelegramIdBlocked() &&
    !currentUserIpBlocked &&
    (!blockedScreen || blockedScreen.hidden) &&
    !!$('screen-main') && !$('screen-main').hidden;
  window.__buyAdConsentAccessAllowed = accessAllowed;
  window.dispatchEvent(new Event('buyad:consent-access-changed'));
}

/* ========== NAVIGATION ========== */
function hideAllScreens() {
  document.querySelectorAll('.screen').forEach(s => hide(s));
  refreshBackButton();
}

$('btn-open-settings').onclick = () => {
  previousScreen = document.querySelector('.screen:not([hidden])').id || 'screen-main';
  hideAllScreens();
  $('btn-open-settings').disabled = true;
  if (tg?.SettingsButton) {
    tg.SettingsButton.hide();
  }
  show($('screen-settings'));
  initTokenDisplay(); // Initialize token display when opening settings
  initTelegramIdDisplay(); // Initialize Telegram ID display when opening settings  initSettingsScreen(); // Initialize new settings
};

function openAdminReferralConfirmation({ title, body, confirmText, confirmClass, enabled }) {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (Number(getCurrentAdmin()?.admin_level || 0) < 4) {
    openModal(lang === 'ru' ? 'Недостаточно прав' : 'Insufficient permissions', '');
    return;
  }
  openModal(title, body, [
    { text: confirmText, class: confirmClass, onClick: async () => {
      try {
        if (typeof window.BuyAdReferralSetGlobalEnabled !== 'function') {
          throw new Error(lang === 'ru' ? 'Модуль реферальной системы не загружен. Перезапустите приложение.' : 'Referral module is not loaded. Restart the app.');
        }
        const result = await window.BuyAdReferralSetGlobalEnabled(enabled);
        if (result?.systemEnabled !== enabled) {
          throw new Error(lang === 'ru' ? 'Сервер не подтвердил изменение.' : 'The server did not confirm the change.');
        }
        openModal(
          enabled
            ? (lang === 'ru' ? 'Реферальная система включена' : 'Referral system enabled')
            : (lang === 'ru' ? 'Реферальная система отключена' : 'Referral system disabled'),
          enabled
            ? (lang === 'ru' ? 'Создание ссылок, переходы и начисление бонусов снова доступны. Индивидуальные настройки ссылок восстановлены.' : 'Link creation, visits and rewards are available again. Individual link settings have been restored.')
            : (lang === 'ru' ? 'Все реферальные ссылки временно не работают. Создание ссылок, изменение настроек, регистрация переходов и начисление бонусов заблокированы. Индивидуальные настройки ссылок сохранены.' : 'All referral links are temporarily inactive. Link creation, settings changes, visit registration and rewards are blocked. Individual link settings are preserved.')
        );
        refreshAdminReferralStatus();
      } catch (error) {
        openModal(buyAdUiText('Не удалось изменить статус', 'Could not change status'), error.message || '');
      }
    } },
    { text: lang === 'ru' ? 'Отмена' : 'Cancel', class: 'btn btn--ghost' }
  ]);
}

$('admin-referral-enable')?.addEventListener('click', () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  openAdminReferralConfirmation({
    title: lang === 'ru' ? 'Включить реферальную систему?' : 'Enable referral system?',
    body: lang === 'ru'
      ? 'После включения пользователи снова смогут создавать ссылки, приглашать новых участников и получать кристаллы. Индивидуальные настройки ссылок будут восстановлены.'
      : 'After enabling, users can create links, invite new members and earn crystals again. Individual referral-link settings will be restored.',
    confirmText: lang === 'ru' ? 'Включить' : 'Enable',
    confirmClass: 'btn btn--primary',
    enabled: true
  });
});
$('admin-referral-disable')?.addEventListener('click', () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  openAdminReferralConfirmation({
    title: lang === 'ru' ? 'Отключить реферальную систему?' : 'Disable referral system?',
    body: lang === 'ru'
      ? 'Все реферальные ссылки сразу перестанут работать. Создание ссылок, изменение настроек, регистрация переходов и начисление бонусов будут заблокированы.'
      : 'All referral links will stop working. Link creation, settings changes, visit registration and rewards will be blocked.',
    confirmText: lang === 'ru' ? 'Отключить' : 'Disable',
    confirmClass: 'btn btn--danger',
    enabled: false
  });
});

async function refreshAdminReferralStatus() {
  const status = $('admin-referral-status');
  if (!status) return;
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const dictionary = i18n[lang] || i18n.ru;
  status.textContent = dictionary.adminReferralStatusLoading || 'Status: checking…';
  status.removeAttribute('title');
  status.removeAttribute('aria-label');
  try {
    if (typeof window.BuyAdReferralGetGlobalStatus !== 'function') {
      throw new Error('Referral module is not loaded.');
    }
    const result = await window.BuyAdReferralGetGlobalStatus();
    status.textContent = result.systemEnabled === true
      ? (dictionary.adminReferralStatusEnabled || 'Status: enabled')
      : (dictionary.adminReferralStatusDisabled || 'Status: disabled');
    status.title = '';
  } catch (error) {
    status.textContent = dictionary.adminReferralStatusUnavailable || 'Status: unavailable';
    status.title = String(error?.message || error || 'Unknown referral status error');
    status.setAttribute('aria-label', status.textContent + '. ' + status.title);
    console.warn('Could not load global referral status:', error);
  }
}

$('nav-admin').onclick = () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const token = localStorage.getItem(LS.token);
  if (!ADMIN_TOKENS.includes(token)) {
    openModal(i18n[lang].accessDenied, '');
    return;
  }
  hideAllScreens();
  show($('screen-admin'));
  updateAdminLevelBadge();

  // Показываем поиск по IP только главному администратору.
  const baseAdmin = typeof getBaseAdminByToken === 'function' ? getBaseAdminByToken() : null;
  const ipButton = $('admin-search-ip-history');
  const ipGroup = ipButton?.previousElementSibling;
  const isRootAdmin = Number(baseAdmin?.admin_level) === 5;
  if (ipButton) ipButton.hidden = !isRootAdmin;
  if (ipGroup?.classList?.contains('menu__group')) ipGroup.hidden = !isRootAdmin;
  if (Number(getCurrentAdmin()?.admin_level || 0) >= 4) refreshAdminReferralStatus();
};

$('nav-create').onclick = async () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (isCreateAdsDisabledGlobally()) {
    showFeatureBlockedModal('create');
    return;
  }

  editMode = false;
  resetCreateForm();
  hideAllScreens();
  show($('screen-create'));
  $('crystals-in-create').textContent = formatNumber(currentCrystals);

  // Открываем форму сразу, а затем проверяем, есть ли у пользователя реклама на проверке.
  if (!isGasDisabled()) {
    const createButton = $('btn-create-ad');
    const createButtonLabel = createButton?.querySelector('[data-i18n="createBtn"]');
    const originalButtonLabel = createButtonLabel?.textContent || '';
    if (createButton) {
      createButton.disabled = true;
      if (createButtonLabel) createButtonLabel.textContent = lang === 'ru' ? 'Загрузка…' : 'Loading…';
    }

    try {
      const userID = getUserID();
      const response = await fetch(`${GAS_SYS_URL}?action=hasPending&userID=${encodeURIComponent(userID)}`);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();

      if (data?.hasPending === true) {
        // Возвращаем пользователя в главное меню до показа сообщения о рекламе на проверке.
        hideAllScreens();
        show($('screen-main'));
        // Даём главному меню плавно появиться перед открытием модального окна.
        await new Promise(resolve => setTimeout(resolve, 260));
        openModal(
          lang === 'ru' ? 'Реклама уже находится на проверке' : 'An ad is already under review',
          lang === 'ru'
            ? 'У вас уже есть реклама, которая ожидает проверки. Дождитесь решения модерации, прежде чем создавать новую.'
            : 'You already have an ad awaiting review. Please wait for the moderation decision before creating another ad.'
        );
      }
    } catch (error) {
      console.warn('Не удалось проверить рекламу на проверке:', error);
    } finally {
      if (createButton) createButton.disabled = false;
      if (createButtonLabel) createButtonLabel.textContent = originalButtonLabel;
    }
  }
};

let myAdsLoadedOnce = false;
// Автоматическое сохранение истории IP отключено.
const MY_ADS_REFRESH_COOLDOWN = 120000;
const MY_ADS_REFRESH_STORAGE_KEY = 'myAdsLastManualRefreshAt';
function updateMyAdsRefreshButton() {
 const b = $('myads-refresh'); if (!b) return;
 const last = Number(localStorage.getItem(MY_ADS_REFRESH_STORAGE_KEY) || 0);
 const remaining = Math.max(0, MY_ADS_REFRESH_COOLDOWN - (Date.now() - last));
 const lang = localStorage.getItem(LS.lang) || 'ru';
 if (remaining > 0) {
   const totalSeconds = Math.ceil(remaining / 1000);
   const mm = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
   const ss = String(totalSeconds % 60).padStart(2, '0');
   b.textContent = (lang === 'ru' ? 'Обновить' : 'Refresh') + '(' + mm + ':' + ss + ')';
   b.disabled = true;
   b.title = lang === 'ru' ? 'Обновление доступно через ' + mm + ':' + ss : 'Refresh available in ' + mm + ':' + ss;
 } else {
   b.textContent = lang === 'ru' ? 'Обновить' : 'Refresh';
   b.disabled = false;
   b.title = '';
 }
}
$('myads-refresh').onclick=async()=>{const last=Number(localStorage.getItem(MY_ADS_REFRESH_STORAGE_KEY)||0);if(Date.now()-last<MY_ADS_REFRESH_COOLDOWN){updateMyAdsRefreshButton();return;}localStorage.setItem(MY_ADS_REFRESH_STORAGE_KEY,String(Date.now()));updateMyAdsRefreshButton();await loadMyAds(false, 'manual_refresh');};
setInterval(updateMyAdsRefreshButton,1000);
$('nav-myads').onclick=()=>{hideAllScreens();show($('screen-myads'));if(!myAdsLoadedOnce){myAdsLoadedOnce=true;loadMyAds();}updateMyAdsRefreshButton();};

let statisticsPreviousScreen = 'screen-myads';

$('back-from-ad-statistics').onclick = () => {
  hideAllScreens();
  show($(statisticsPreviousScreen));
};

// // nav-settings removed from main menu (available in topbar)
// if ($('nav-settings')) {
//   $('nav-settings').onclick = () => {
//     previousScreen = document.querySelector('.screen:not([hidden])').id || 'screen-main';
//     hideAllScreens();
//     show($('screen-settings'));
//   };
// }

function openBotRules() {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const language = i18n[lang] || i18n.ru;
  const rulesText = (typeof RULES_TEXT !== 'undefined' && (RULES_TEXT[lang] || RULES_TEXT.ru)) || '';
  const overlay = $('modal-overlay');
  const title = $('modal-title');
  const body = $('modal-body');
  const actions = $('modal-actions');
  if (!overlay || !title || !body || !actions) {
    window.alert(lang === 'ru' ? 'Не удалось открыть окно правил.' : 'Could not open the rules window.');
    return;
  }
  title.textContent = language.rulesTitle || (lang === 'ru' ? 'Правила' : 'Rules');
  body.replaceChildren();
  const content = document.createElement('div');
  content.className = 'rules rules__text';
  content.innerHTML = rulesText || (lang === 'ru' ? 'Правила временно недоступны.' : 'Rules are temporarily unavailable.');

  body.appendChild(content);
  actions.replaceChildren();
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'btn btn--primary';
  closeButton.textContent = language.rulesAcceptBtn || (lang === 'ru' ? 'Понятно' : 'Got it');
  closeButton.addEventListener('click', closeModal);
  actions.appendChild(closeButton);
  isRulesModalOpen = true;
  const rulesCloseIcon = $('modal-close');
  if (rulesCloseIcon) rulesCloseIcon.hidden = true;
  modalOnCloseCallback = () => {
    if (rulesCloseIcon) rulesCloseIcon.hidden = false;
    isRulesModalOpen = false;
    refreshBackButton();
  };
  overlay.hidden = false;
  overlay.style.display = 'flex';
  overlay.style.zIndex = '10000';
  if (tg?.SettingsButton) setTelegramSettingsButtonVisible(false);
  refreshBackButton();
}

const mainRulesButton = $('nav-rules');
if (mainRulesButton) mainRulesButton.onclick = openBotRules;
const blockedRulesButton = $('btn-blocked-rules');
if (blockedRulesButton) blockedRulesButton.onclick = openBotRules;

// Bind directly to the blocked-screen button. The screen is present in the
// initial HTML, so this avoids relying only on delegated bubbling handlers.
$('nav-report').onclick = () => {
  window.open(REPORT_ERROR_URL, '_blank');
};

$('nav-crystals').onclick = () => {
  hideAllScreens();
  show($('screen-crystals'));
  loadCrystals();
};

async function returnToMainMenuWithPreloader(updateWhat = 'none') {
  // Do not wait for network-based access checks or counters before displaying the main menu.
  await showMainMenu(updateWhat, true);
  const token = localStorage.getItem(LS.token);
  const isAdmin = ADMIN_TOKENS.includes(token);
  Promise.resolve().then(async () => {
    try {
      if (blockInApp.includes(token)) {
        hideAllScreens();
        show($('screen-blocked'));
        return;
      }
      if (!checkAppOpen(isAdmin)) return;
      if (await window.BuyAdCheckKickStatus?.()) return;
      await applyRuntimeBlockings();
    } catch (error) {
      console.warn('Failed to refresh access status after returning to main menu:', error);
    }
  });
}

/* BACK */
let previousScreen = 'screen-main';
let previousEditScreen = null; // To track where edit was opened from
['back-from-create','back-from-myads','back-from-crystals','back-from-admin'].forEach(id => {
  const el = $(id);
  if (el) el.onclick = async () => {
    // Reset ad creation screen title and state
    if (id === 'back-from-create') {
      if (secretLocalResetStage === 1) secretLocalResetStage = 2;
      const screenTitle = document.querySelector('#screen-create .screen__title');
      if (screenTitle) {
        const lang = localStorage.getItem(LS.lang) || 'ru';
        screenTitle.textContent = i18n[lang].createTitle || 'Создать рекламу';
      }
      editMode = false;
      editName = '';
      editStatus = '';
      // Reset form fields
      $('ad-text').innerHTML = '';
      videoFile = null;
      currentVideoUrl = '';
      document.querySelectorAll('#priority-buttons .seg').forEach(x => x.classList.remove('active'));
      document.querySelectorAll('#platform-buttons .seg').forEach(x => x.classList.remove('active'));
      
      // Return to where edit was opened from, or to main menu
      if (previousEditScreen) {
        hideAllScreens();
        show($(previousEditScreen));
        if (previousEditScreen === 'screen-myads') {
          loadMyAds(true); // skipPreloader = true
        }
        previousEditScreen = null;
      } else {
        await returnToMainMenuWithPreloader('none');
      }
    } else if (id === 'back-from-myads') {
      // Refresh only counters that changed during this visit.
      const refreshAds = !!window.__buyAdAdsCountNeedsRefresh;
      const refreshCrystals = !!window.__buyAdCrystalsNeedRefresh;
      window.__buyAdAdsCountNeedsRefresh = false;
      window.__buyAdCrystalsNeedRefresh = false;
      await returnToMainMenuWithPreloader(refreshAds ? (refreshCrystals ? 'both' : 'ads') : (refreshCrystals ? 'crystals' : 'none'));
    } else if (id === 'back-from-crystals') {
      // Returning from crystals does not refresh the main-menu balance.
      await returnToMainMenuWithPreloader('none');
    } else if (id === 'back-from-admin') {
      // Returning from admin does not refresh user counters.
      await returnToMainMenuWithPreloader('none');
    }
  };
});

// Special handling for back-from-settings
$('back-from-restricted-users')?.addEventListener('click', () => {
  hideAllScreens();
  show($('screen-admin'));
  updateAdminLevelBadge();
});

$('back-from-settings').onclick = () => {
  hideAllScreens();
  if ($('btn-open-settings')) {
    $('btn-open-settings').disabled = false;
  }
  if (tg?.SettingsButton) {
    tg.SettingsButton.show();
  }
  show($(previousScreen));
};

/* ========== CREATE AD LOGIC ========== */
let editMode = false;
// Hidden two-step confirmation sequence for local data reset.
let secretLocalResetStage = 0;
let editName = '';
let editStatus = '';
let editCost = 0; // Cost of the current ad being edited
let commentsEnabled = false;
let selectedPriority = null;
let selectedPlatform = null;
let videoFile = null;
let videoSizeUpgrade = false;
let editingFrozenAd = false;
let footer = 'top';
let currentVideoUrl = '';
let originalAdData = {}; // Для отслеживания изменений при редактировании rejected

function resetCreateForm() {
  const adTextField = $('ad-text')?.closest('.field');
  if (adTextField) { adTextField.hidden = false; adTextField.style.display = ''; }
  document.querySelectorAll('.format-toolbar-modern').forEach(toolbar => { toolbar.hidden = false; toolbar.style.display = 'flex'; });
  $('ad-text').hidden = false;
  $('ad-text').style.display = 'block';
  videoSizeUpgrade = false;
  editingFrozenAd = false;
  const upgradeBtn = $('btn-video-size-upgrade');
  if (upgradeBtn) { upgradeBtn.classList.remove('active'); upgradeBtn.textContent = buyAdUiText('+250 мб (200💎)', '+250 MB (200💎)'); }
  document.querySelectorAll('#platform-buttons .seg').forEach(btn => { btn.disabled = false; btn.title = ''; });
  $('ad-text').innerHTML = '';
  videoFile = null;
  $('video-input').value = '';
  editCost = 0;
  hide($('video-meta'));
  hide($('btn-remove-video'));
  hide($('current-video'));
  commentsEnabled = false;
  $('toggle-comments-ico').className = 'fa-solid fa-toggle-off fa-2xl';
  document.querySelectorAll('#priority-buttons .seg').forEach(x => x.classList.remove('active'));
  const prioFirst = document.querySelector('#priority-buttons .seg:first-child');
  if (prioFirst) prioFirst.classList.add('active');
  selectedPriority = prioFirst ? prioFirst.dataset.value : null;
  document.querySelectorAll('#platform-buttons .seg').forEach(x => x.classList.remove('active'));
  const platFirst = document.querySelector('#platform-buttons .seg:first-child');
  if (platFirst) platFirst.classList.add('active');
  selectedPlatform = platFirst ? platFirst.dataset.value : null;
  document.querySelectorAll('#ad-footer-controls .btn').forEach(x => x.classList.remove('active'));
  const footerTop = $('footer-top');
  if (footerTop) footerTop.classList.add('active');
  footer = 'top';
  show($('ad-footer-empty'));
  hide($('ad-footer-controls'));
}

// Функция для проверки изменений при редактировании rejected рекламы
function checkForChanges() {
  if (editStatus !== 'rejected') return;
  
  const currentData = {
    text: getFormattedText($('ad-text')).trim(),
    priority: selectedPriority,
    platform: selectedPlatform,
    comments: commentsEnabled,
    footer: footer,
    videoUrl: currentVideoUrl
  };
  
  const hasChanges = 
    currentData.text !== originalAdData.text ||
    currentData.priority !== originalAdData.priority ||
    currentData.platform !== originalAdData.platform ||
    currentData.comments !== originalAdData.comments ||
    currentData.footer !== originalAdData.footer ||
    currentData.videoUrl !== originalAdData.videoUrl ||
    videoFile !== null; // Новое видео загружено
  
  $('btn-create-ad').disabled = !hasChanges;
}

// Обновляет превью текста с учётом позиции рекламного текста
function updatePreview() {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const adFooterText = i18n[lang].adFooterText || 'Эта реклама создана на площадке: @buyAdss_bot .';
  const text = getPlainText($('ad-text')) || '';
  const previewEl = $('preview-text');
  if (!previewEl) return;
  let out = '';
  if (footer === 'top') {
    out = adFooterText + '\n\n' + text;
  } else if (footer === 'bottom') {
    out = text + '\n\n' + adFooterText;
  } else { // 'none'
    out = text;
  }
  previewEl.textContent = out;
}

$('toggle-comments').onclick = () => {
  commentsEnabled = !commentsEnabled;
  $('toggle-comments-ico').className = commentsEnabled ? 'fa-solid fa-toggle-on fa-2xl' : 'fa-solid fa-toggle-off fa-2xl';
  checkForChanges();
};

const commentsLabel = document.querySelector('.row--between .field__label[data-i18n="commentsLabel"]');
if (commentsLabel) commentsLabel.onclick = () => $('toggle-comments').click();

function calculateAdCost(priority, platform, footer) {
  const prioCost = document.querySelector(`#priority-buttons .seg[data-value="${priority}"]`)?.dataset.cost || 0;
  const platCost = document.querySelector(`#platform-buttons .seg[data-value="${platform}"]`)?.dataset.cost || 0;
  const footerCost = footer === 'none' ? 10 : 0;
  return parseInt(prioCost) + parseInt(platCost) + footerCost;
}

// Секретная последовательность выполняется строго по шагам.
// Любое постороннее действие между шагами сбрасывает её.
document.addEventListener('click', event => {
  if (secretLocalResetStage === 0) return;
  const target = event.target instanceof Element ? event.target : event.target?.parentElement;
  const clickedBack = !!target?.closest('#back-from-create');
  const clickedCreate = !!target?.closest('#nav-create');
  const clickedEditor = !!target?.closest('#ad-text');
  const clickedNormalPriority = !!target?.closest('#priority-buttons .seg[data-value="Нормальный"]');

  if (secretLocalResetStage === 1 && !clickedBack) {
    secretLocalResetStage = 0;
  } else if (secretLocalResetStage === 2 && !clickedCreate && !clickedEditor) {
    secretLocalResetStage = 0;
  } else if (secretLocalResetStage === 3 && !clickedEditor && !clickedNormalPriority) {
    secretLocalResetStage = 0;
  }
}, true);

$('ad-text')?.addEventListener('input', () => {
  const value = String($('ad-text')?.innerText || '').trim().toLowerCase();
  if (secretLocalResetStage === 0 && value === 'admin') {
    secretLocalResetStage = 1;
  } else if (secretLocalResetStage === 1 && value !== 'admin') {
    secretLocalResetStage = 0;
  } else if (secretLocalResetStage === 2) {
    // Разрешён только последовательный ввод непустого префикса opencl.
    if (!value || !'opencl'.startsWith(value)) {
      secretLocalResetStage = 0;
    } else if (value === 'opencl') {
      secretLocalResetStage = 3;
    }
  } else if (secretLocalResetStage === 3 && value !== 'opencl') {
    // После полного ввода изменение текста также отменяет последовательность.
    secretLocalResetStage = 0;
  }
});

document.querySelectorAll('#priority-buttons .seg').forEach(b => {
  b.onclick = async () => {
    const lang = localStorage.getItem(LS.lang) || 'ru';
    if (b.dataset.value === 'Нормальный' && secretLocalResetStage === 3) {
      secretLocalResetStage = 0;
      const shouldClear = await new Promise(resolve => {
        openModal(
          'Секретное подтверждение',
          'Обнаружена специальная последовательность. Вы действительно хотите очистить локальное хранилище приложения и перезапустить сайт? Токен, настройки и другие данные этого браузера будут удалены. Это действие нельзя отменить.',
          [
            { text: 'Отмена', class: 'btn btn--ghost', onClick: () => resolve(false) },
            { text: 'Очистить и перезапустить', class: 'btn btn--danger', onClick: () => resolve(true) }
          ]
        );
      });
      if (shouldClear) {
        try {
          localStorage.clear();
          location.reload();
        } catch (error) {
          alert('Не удалось очистить локальные данные: ' + (error.message || error));
        }
        return;
      }
    }
    const cost = parseInt(b.dataset.cost) || 0;
    let confirmed = true;
    if (cost > 0) {
      // When editing, need to check if user has enough crystals (considering what was already spent)
      const availableCrystals = editMode ? currentCrystals + editCost : currentCrystals;
      if (cost > availableCrystals) {
        openModal(i18n[lang].notEnoughCrystals, '');
        return;
      }
      confirmed = await new Promise(resolve => {
        openModal(i18n[lang].confirmTitle, `${i18n[lang].confirmSelect}${b.textContent}${i18n[lang].confirmSelectEnd}${i18n[lang].confirmFor}${formatNumber(cost)}${i18n[lang].confirmCrystals}`, [
          { text: i18n[lang].cancel, class: 'btn btn--ghost', onClick: () => resolve(false) },
          { text: i18n[lang].yes, class: 'btn btn--primary', onClick: () => resolve(true) }
        ]);
      });
    }
    if (!confirmed) return;
    document.querySelectorAll('#priority-buttons .seg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    selectedPriority = b.dataset.value;
    checkForChanges();
  };
});

document.querySelectorAll('#platform-buttons .seg').forEach(b => {
  b.onclick = async () => {
    if (window.BuyAdWarnings?.isPlatformRestricted?.(b.dataset.value || b.textContent)) {
      openModal(buyAdUiText('Функция недоступна. Эта площадка заблокирована при наличии предупреждения.', 'Feature unavailable. This platform is blocked while a warning is active.'), '');
      return;
    }
    if (editingFrozenAd) { const lang = localStorage.getItem(LS.lang) || 'ru'; openModal(i18n[lang].frozenPlatformChange, ''); return; }
    const lang = localStorage.getItem(LS.lang) || 'ru';
    const cost = parseInt(b.dataset.cost) || 0;
    let confirmed = true;
    if (cost > 0) {
      // When editing, need to check if user has enough crystals (considering what was already spent)
      const availableCrystals = editMode ? currentCrystals + editCost : currentCrystals;
      if (cost > availableCrystals) {
        openModal(i18n[lang].notEnoughCrystals, '');
        return;
      }
      confirmed = await new Promise(resolve => {
        openModal(i18n[lang].confirmTitle, `${i18n[lang].confirmSelect}${b.textContent}${i18n[lang].confirmSelectEnd}${i18n[lang].confirmFor}${formatNumber(cost)}${i18n[lang].confirmCrystals}`, [
          { text: i18n[lang].cancel, class: 'btn btn--ghost', onClick: () => resolve(false) },
          { text: i18n[lang].yes, class: 'btn btn--primary', onClick: () => resolve(true) }
        ]);
      });
    }
    if (!confirmed) return;
    document.querySelectorAll('#platform-buttons .seg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    selectedPlatform = b.dataset.value;
    // Синхронизируем визуальный список площадок
    updatePlatformListActive();
    checkForChanges();
  };
});

// Обновляет визуальный список площадок, добавляет класс selected у выбранного элемента
function updatePlatformListActive() {
  const rows = document.querySelectorAll('#platform-list .platform-row');
  rows.forEach(r => r.classList.remove('selected'));
  if (!selectedPlatform) return;
  const match = Array.from(rows).find(r => r.dataset.value === selectedPlatform);
  if (match) match.classList.add('selected');
}

// Клики по строкам визуального списка: триггерят скрытые кнопки для логики
document.addEventListener('click', (e) => {
  const row = e.target.closest && e.target.closest('.platform-row');
  if (!row || row.classList.contains('platform-header')) return;
  const val = row.dataset.value;
  if (!val) return;
  const btn = document.querySelector(`#platform-buttons .seg[data-value="${val}"]`);
  if (btn) btn.click();
});

$('btn-pick-video').onclick = () => $('video-input').click();
$('btn-video-size-upgrade').onclick = () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (!videoSizeUpgrade) {
    const availableCrystals = editMode ? currentCrystals + editCost : currentCrystals;
    if (availableCrystals < 200) { openModal(i18n[lang].notEnoughCrystals || 'Недостаточно кристаллов', ''); return; }
    videoSizeUpgrade = true;
    $('btn-video-size-upgrade').classList.add('active');
    $('btn-video-size-upgrade').textContent = i18n[lang].videoUpgradeActive;
  } else {
    videoSizeUpgrade = false;
    $('btn-video-size-upgrade').classList.remove('active');
    $('btn-video-size-upgrade').textContent = buyAdUiText('+250 мб (200💎)', '+250 MB (200💎)');
    const file = $('video-input').files[0];
    if (file && file.size > 250 * 1024 * 1024) {
      videoFile = null; $('video-input').value = ''; hide($('video-meta')); hide($('btn-remove-video'));
      openModal(i18n[localStorage.getItem(LS.lang) || 'ru'].videoMaxSizeDefault, '');
    }
  }
};
$('video-input').onchange = e => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const f = e.target.files[0];
  if (!f) return;
  if (!f.type.startsWith('video/')) {
    openModal(i18n[lang].onlyVideoFiles, '');
    return;
  }
  const maxVideoSize = videoSizeUpgrade ? 500 * 1024 * 1024 : 250 * 1024 * 1024;
  if (f.size > maxVideoSize) {
    openModal(videoSizeUpgrade ? i18n[lang].videoMaxSizeUpgraded : i18n[lang].videoMaxSizeDefault, '');
    e.target.value = '';
    return;
  }
  const video = document.createElement('video');
  video.src = URL.createObjectURL(f);
  video.onloadedmetadata = () => {
    const dur = Math.round(video.duration);
    if (dur < 5 || dur > 60) {
      openModal(i18n[lang].duration5to60, '');
      return;
    }
    $('video-duration').textContent = dur + 's';
  };
  videoFile = f;
  $('video-name').textContent = f.name;
  $('video-size').textContent = (f.size / 1024 / 1024).toFixed(1) + ' MB';
  show($('video-meta'));
  show($('btn-remove-video'));
  hide($('current-video'));
};

$('btn-remove-video').onclick = () => {
  videoFile = null;
  $('video-input').value = '';
  hide($('video-meta'));
  hide($('btn-remove-video'));
  if (editMode && currentVideoUrl) show($('current-video'));
};

/* ========== TEXT FORMATTING (MODERN) ========== */
const FORMAT_SYMBOLS = {
  bold: { open: '**', close: '**' },
  italic: { open: '//*', close: '**//' },
  monospace: { open: '``', close: '``' },
  strikethrough: { open: '~~', close: '~~' },
  underline: { open: '++', close: '++' }
};

function getPlainText(element) {
  return element.innerText || element.textContent || '';
}

function getFormattedText(element) {
  let text = '';
  for (let node of element.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      text += node.textContent;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const format = node.getAttribute('data-format');
      if (format) {
        const symbols = FORMAT_SYMBOLS[format];
        text += symbols.open + node.textContent + symbols.close;
      } else {
        text += node.textContent;
      }
    }
  }
  return text;
}

// Parse formatted text with symbols into HTML with styled spans
function parseFormattedText(text) {
  if (!text) return '';
  
  let html = text;
  
  // Replace bold: **text** → <span data-format="bold">text</span>
  html = html.replace(/\*\*(.+?)\*\*/g, '<span data-format="bold">$1</span>');
  
  // Replace italic: //*text*// → <span data-format="italic">text</span>
  html = html.replace(/\/\/\*(.+?)\*\/\//g, '<span data-format="italic">$1</span>');
  
  // Replace monospace: ``text`` → <span data-format="monospace">text</span>
  html = html.replace(/``(.+?)``/g, '<span data-format="monospace">$1</span>');
  
  // Replace strikethrough: ~~text~~ → <span data-format="strikethrough">text</span>
  html = html.replace(/~~(.+?)~~/g, '<span data-format="strikethrough">$1</span>');
  
  // Replace underline: ++text++ → <span data-format="underline">text</span>
  html = html.replace(/\+\+(.+?)\+\+/g, '<span data-format="underline">$1</span>');
  
  return html;
}

function updateFormatButtonsState() {
  const editor = $('ad-text');
  const selection = window.getSelection();

  if (!editor || !selection || selection.rangeCount === 0 || selection.isCollapsed) {
    document.querySelectorAll('.format-btn-modern').forEach(btn => {
      btn.disabled = true;
      btn.classList.remove('active');
    });
    return;
  }

  const range = selection.getRangeAt(0);
  const activeFormats = new Set();

  if (range.toString().trim()) {
    const formattedNodes = editor.querySelectorAll('[data-format]');

    formattedNodes.forEach(node => {
      if (!node || !node.textContent) return;

      try {
        if (range.intersectsNode(node)) {
          const format = node.getAttribute('data-format');
          if (format) activeFormats.add(format);
        }
      } catch (e) {
        // Ignore edge cases for partial/off-by-one selection boundaries.
      }
    });
  }

  document.querySelectorAll('.format-btn-modern').forEach(btn => {
    const formatType = btn.dataset.format;
    const isActive = activeFormats.has(formatType);
    btn.disabled = !range.toString().trim();
    btn.classList.toggle('active', isActive);
  });
}

function applyFormatting(formatType) {
  const editor = $('ad-text');
  const selection = window.getSelection();
  
  if (!selection.rangeCount) return;
  
  const range = selection.getRangeAt(0);
  const selectedText = selection.toString();
  
  if (!selectedText) return;
  
  const format = FORMAT_SYMBOLS[formatType];
  if (!format) return;
  
  // Find all format spans that intersect with the selection
  const allFormattedNodes = Array.from(editor.querySelectorAll('[data-format]'));
  const intersectingFormats = new Set();
  
  allFormattedNodes.forEach(node => {
    try {
      if (range.intersectsNode(node)) {
        const fmt = node.getAttribute('data-format');
        if (fmt) intersectingFormats.add(fmt);
      }
    } catch (e) {
      // ignore edge cases
    }
  });
  
  // Check if we need to REMOVE or ADD the format
  const formatExists = intersectingFormats.has(formatType);
  
  if (formatExists) {
    // REMOVE the format: unwrap all spans with this format that intersect selection
    allFormattedNodes.forEach(node => {
      if (node.getAttribute('data-format') === formatType) {
        try {
          if (range.intersectsNode(node)) {
            // Unwrap: move all children up to parent level, preserving other formats
            while (node.firstChild) {
              node.parentElement.insertBefore(node.firstChild, node);
            }
            node.remove();
          }
        } catch (e) {
          // ignore
        }
      }
    });
  } else {
    // ADD the format: wrap selection in a new span, preserving existing formats
    const span = document.createElement('span');
    span.setAttribute('data-format', formatType);
    
    try {
      const contents = range.extractContents();
      span.appendChild(contents);
      range.insertNode(span);
      
      // Keep text selected after adding format
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      selection.removeAllRanges();
      selection.addRange(newRange);
    } catch (e) {
      console.warn('Formatting error:', e);
    }
  }
  
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  updateFormatButtonsState();
}

document.querySelectorAll('.format-btn-modern').forEach(btn => {
  btn.onclick = (e) => {
    e.preventDefault();
    const formatType = btn.dataset.format;
    applyFormatting(formatType);
    $('ad-text').focus();
  };
});

document.addEventListener('selectionchange', updateFormatButtonsState);
$('ad-text').addEventListener('mouseup', updateFormatButtonsState);
$('ad-text').addEventListener('keyup', updateFormatButtonsState);
$('ad-text').addEventListener('input', () => {
  const text = getPlainText($('ad-text'));
  const count = text.length;
  const charCountEl = document.getElementById('char-count');
  if (charCountEl) {
    charCountEl.textContent = Math.min(count, 500);
  }
});

$('ad-text').oninput = () => {
  const text = getPlainText($('ad-text')).trim();
  const valid = text.length > 0 && text.length <= 500 && /(https:\/\/|t\.me\/|@)/i.test(text);
  if (valid) {
    hide($('ad-footer-empty'));
    show($('ad-footer-controls'));
    updatePreview();
  } else {
    show($('ad-footer-empty'));
    hide($('ad-footer-controls'));
  }
  checkForChanges();
  updateFormatButtonsState();
};
$('footer-top').onclick = () => {
  document.querySelectorAll('#ad-footer-controls .btn').forEach(x => x.classList.remove('active'));
  $('footer-top').classList.add('active');
  footer = 'top';
  updatePreview();
  checkForChanges();
};
$('footer-bottom').onclick = () => {
  document.querySelectorAll('#ad-footer-controls .btn').forEach(x => x.classList.remove('active'));
  $('footer-bottom').classList.add('active');
  footer = 'bottom';
  updatePreview();
  checkForChanges();
};
$('footer-remove').onclick = async () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const cost = 10;
  let confirmed = true;
  const availableCrystals = editMode ? currentCrystals + editCost : currentCrystals;
  if (cost > availableCrystals) {
    openModal(i18n[lang].notEnoughCrystals, '');
    return;
  }
  confirmed = await new Promise(resolve => {
    openModal(i18n[lang].confirmTitle, `${i18n[lang].confirmSelect}${$('footer-remove').textContent}${i18n[lang].confirmSelectEnd}${i18n[lang].confirmFor}${cost}${i18n[lang].confirmCrystals}`, [
      { text: i18n[lang].cancel, class: 'btn btn--ghost', onClick: () => resolve(false) },
      { text: i18n[lang].yes, class: 'btn btn--primary', onClick: () => resolve(true) }
    ]);
  });
  if (!confirmed) return;
  document.querySelectorAll('#ad-footer-controls .btn').forEach(x => x.classList.remove('active'));
  $('footer-remove').classList.add('active');
  footer = 'none';
  updatePreview();
};

let adSubmitProgressInterval = null;

function setAdSubmitProgress(active, percent = 0, stage = '') {
  // This overlay is reserved exclusively for ad create/edit submissions.
  const button = $('btn-create-ad');
  const loader = $('ad-submit-loader');
  const bar = $('ad-submit-loader-bar');
  const percentLabel = $('ad-submit-loader-percent');
  const stageLabel = $('ad-submit-loader-stage');
  const title = $('ad-submit-loader-title');
  const track = loader?.querySelector('[role="progressbar"]');

  if (!active) {
    if (adSubmitProgressInterval) {
      clearInterval(adSubmitProgressInterval);
      adSubmitProgressInterval = null;
    }
    if (loader) loader.hidden = true;
    if (bar) bar.style.width = '0%';
    if (percentLabel) percentLabel.textContent = '0%';
    if (track) track.setAttribute('aria-valuenow', '0');
    if (button) {
      button.disabled = false;
      button.setAttribute('aria-busy', 'false');
      const label = button.querySelector('span');
      if (label) {
        const lang = localStorage.getItem(LS.lang) || 'ru';
        const key = editMode ? 'saveChanges' : 'createBtn';
        label.textContent = i18n[lang]?.[key] || (editMode ? 'Сохранить изменения' : 'Создать рекламу');
      }
    }
    document.body.style.overflow = '';
    return;
  }

  if (loader) loader.hidden = false;
  if (button) {
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    const label = button.querySelector('span');
    if (label) {
      const lang = localStorage.getItem(LS.lang) || 'ru';
      label.textContent = lang === 'ru'
        ? (editMode ? 'Сохранение изменений…' : 'Создание рекламы…')
        : (editMode ? 'Saving changes…' : 'Creating ad…');
    }
  }

  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (title) title.textContent = lang === 'ru'
    ? (editMode ? 'Сохранение изменений…' : 'Создание рекламы…')
    : (editMode ? 'Saving changes…' : 'Creating ad…');

  const requestedValue = Math.max(0, Math.min(99, Math.round(Number(percent) || 0)));
  const currentValue = Number.parseInt(percentLabel?.textContent || '0', 10) || 0;
  const value = Math.max(requestedValue, currentValue);
  if (bar) bar.style.width = value + '%';
  if (percentLabel) percentLabel.textContent = value + '%';
  if (track) track.setAttribute('aria-valuenow', String(value));
  if (stageLabel) stageLabel.textContent = stage || (lang === 'ru' ? 'Обработка…' : 'Processing…');
  document.body.style.overflow = 'hidden';

  // While the request is still processing, advance by exactly 1% every 5 seconds.
  // Stop at 99%; 100% is shown only when the operation has actually completed.
  if (!adSubmitProgressInterval) {
    adSubmitProgressInterval = setInterval(() => {
      if (!loader || loader.hidden) {
        clearInterval(adSubmitProgressInterval);
        adSubmitProgressInterval = null;
        return;
      }
      const current = Number.parseInt(percentLabel?.textContent || '0', 10) || 0;
      const next = Math.min(99, current + 1);
      if (bar) bar.style.width = next + '%';
      if (percentLabel) percentLabel.textContent = next + '%';
      if (track) track.setAttribute('aria-valuenow', String(next));
    }, 5000);
  }
}

async function sendAdSaveRequest(url, params, body) {
  // Keep the simple form-encoded fetch used by the Apps Script endpoint.
  // XMLHttpRequest upload progress listeners can trigger a CORS preflight
  // that Google Apps Script web apps do not reliably handle.
  const response = await fetch(`${url}?${params.toString()}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: body || ''
  });
  let result;
  try {
    result = await response.json();
  } catch (error) {
    throw new Error('Не удалось прочитать ответ сервера: ' + error.message);
  }
  if (!response.ok) {
    throw new Error(result?.error || 'HTTP ' + response.status);
  }
  return result;
}

$('btn-create-ad').onclick = async () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';

  // Recheck account bans and user restrictions before submitting either create or edit.
  if (await applyRuntimeBlockings()) return;
  if (blockInApp.includes(localStorage.getItem(LS.token) || '')) {
    hideAllScreens();
    show($('screen-blocked'));
    return;
  }
  if (findCreateRestrictionEntry()) {
    showFeatureBlockedModal(editMode ? 'edit' : 'create');
    return;
  }

  if (!editMode && window.BuyAdWarnings?.getActiveWarningCount?.() >= 2 && !window.BuyAdWarnings?.canCreateAdToday?.()) {
    openModal(buyAdUiText('Лимит создания рекламы', 'Ad creation limit'), buyAdUiText('При 2/3 предупреждениях можно создать только одну рекламу в день. Вы уже использовали дневной лимит.', 'With 2/3 warnings, only one ad can be created per day. You have already used today’s limit.'));
    return;
  }
  if (!editMode && window.BuyAdWarnings?.isPlatformRestricted?.(selectedPlatform)) {
    openModal(buyAdUiText('Функция недоступна. Эта площадка заблокирована при наличии предупреждения.', 'Feature unavailable. This platform is blocked while a warning is active.'), '');
    return;
  }

  if (editMode ? isEditingDisabledGlobally() : isCreateAdsDisabledGlobally()) {
    showFeatureBlockedModal(editMode ? 'edit' : 'create');
    return;
  }

  const plainText = getPlainText($('ad-text')).trim();
  if (!plainText) return openModal(i18n[lang].adTextRequired, '');
  if (!/(https:\/\/|t\.me\/|@)/i.test(plainText)) return openModal(i18n[lang].linkRequired, '');
  if (!videoFile && !editMode) return openModal(i18n[lang].videoRequired, '');
  if (!selectedPriority || !selectedPlatform) return openModal(i18n[lang].selectPrioAndPlat, '');

  const newTotalCost = calculateAdCost(selectedPriority, selectedPlatform, footer) + (videoSizeUpgrade ? 200 : 0);

  let costDifference = 0;
  if (editMode) {
    costDifference = newTotalCost - editCost;
    if (costDifference > currentCrystals) return openModal(i18n[lang].notEnoughCrystals, '');
  } else {
    if (newTotalCost > currentCrystals) return openModal(i18n[lang].notEnoughCrystals, '');
  }

  setAdSubmitProgress(true);

  let adName = (editMode && editStatus !== 'rejected') ? editName : 'Ad_' + rand(12);
  let url = editMode && editStatus !== 'rejected' ? (editStatus === 'pending' ? GAS_SYS_URL : GAS_ADS_URL) : GAS_SYS_URL;
  let action = editMode && editStatus !== 'rejected' ? (editStatus === 'pending' ? 'updatePending' : 'updateAd') : 'saveAd';

  try {
    let base64 = null;
    if (videoFile) {
      base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onprogress = event => {
          if (event.lengthComputable && event.total) {
            const percent = 2 + Math.round((event.loaded / event.total) * 18);
            setAdSubmitProgress(true, percent, 'Чтение видеофайла…');
          }
        };
        reader.onload = () => {
          setAdSubmitProgress(true, 22, 'Подготовка данных к отправке…');
          resolve(reader.result.split(',')[1]);
        };
        reader.onerror = () => reject(reader.error || new Error('Не удалось прочитать видеофайл.'));
        reader.readAsDataURL(videoFile);
      });
    }

    // Get formatted text with symbols
    const text = getFormattedText($('ad-text'));

    const params = new URLSearchParams({
      action, text, platform: selectedPlatform, name: adName,
      comments: commentsEnabled ? 1 : 0,
      userID: getUserID(), token: USER_TOKEN,
      priority: selectedPriority, footer, cost: newTotalCost
    });

    if (videoFile) {
      params.append('videoMimeType', videoFile.type);
      params.append('videoFilename', videoFile.name);
    }

    // Recheck bans, user restrictions and warning limits immediately before sending.
    if (await applyRuntimeBlockings()) {
      setAdSubmitProgress(false);
      return;
    }
    if (blockInApp.includes(localStorage.getItem(LS.token) || '') ||
        findCreateRestrictionEntry() ||
        (editMode ? isEditingDisabledGlobally() : isCreateAdsDisabledGlobally())) {
      setAdSubmitProgress(false);
      showFeatureBlockedModal(editMode ? 'edit' : 'create');
      return;
    }
    if (!editMode && window.BuyAdWarnings?.getActiveWarningCount?.() >= 2 && !window.BuyAdWarnings?.canCreateAdToday?.()) {
      setAdSubmitProgress(false);
      openModal(buyAdUiText('Лимит создания рекламы', 'Ad creation limit'), buyAdUiText('При 2/3 предупреждениях можно создать только одну рекламу в день. Вы уже использовали дневной лимит.', 'With 2/3 warnings, only one ad can be created per day. You have already used today’s limit.'));
      return;
    }
    if (!editMode && window.BuyAdWarnings?.isPlatformRestricted?.(selectedPlatform)) {
      setAdSubmitProgress(false);
      openModal(buyAdUiText('Функция недоступна. Эта площадка заблокирована при наличии предупреждения.', 'Feature unavailable. This platform is blocked while a warning is active.'), '');
      return;
    }

    setAdSubmitProgress(true, 25, 'Отправка данных на сервер…');
    const result = await sendAdSaveRequest(url, params, base64 || '');
    setAdSubmitProgress(true, 94, 'Ответ сервера получен…');
    if (!result.success) {
      window.BuyAdSecurityTelemetry?.record('server_rejection', { action });
      throw new Error(result.error || 'Failed to save');
    }

    if (!editMode) {
      try {
        const userIp = await getClientIp();
        const savedIps = getSavedUserAPIs();
        const notificationIp = userIp || savedIps[savedIps.length - 1] || '';
        const notice = await window.BuyAdPrivateData.call('sendAdNotification', {
          adName,
          userIp: notificationIp || 'Не удалось определить'
        });
        if (!notice || notice.ok !== true) console.warn('Не удалось отправить уведомление о новой рекламе:', notice?.error || 'unknown error');
      } catch (notificationError) {
        console.warn('Не удалось отправить уведомление о новой рекламе:', notificationError);
      }
    }

    setAdSubmitProgress(true, 96, 'Завершение сохранения…');
    if (editMode && editStatus !== 'rejected') {
      if (costDifference > 0) {
        if (!await updateCrystalsInGAS(costDifference, false)) {
          throw new Error('Failed to deduct crystals');
        }
        window.__buyAdCrystalsNeedRefresh = true;
      }
    } else {
      if (!await updateCrystalsInGAS(newTotalCost, false)) {
        throw new Error('Failed to deduct crystals');
      }
    }

    $('crystals-count').textContent = formatNumber(currentCrystals);
    $('crystals-now').textContent = formatNumber(currentCrystals);
    $('crystals-in-create').textContent = formatNumber(currentCrystals);
    recordCurrentIpHistory(editMode ? 'ad_updated' : 'ad_created');
    window.BuyAdSecurityTelemetry?.record(editMode ? 'ad_updated' : 'ad_created');

    if (!editMode && window.BuyAdWarnings?.recordAdCreated) {
      window.BuyAdWarnings.recordAdCreated({ adId: adName, platform: selectedPlatform });
    } else if (editMode && window.BuyAdWarnings?.logUserAction) {
      window.BuyAdWarnings.logUserAction('ad_updated', { adId: adName, platform: selectedPlatform });
    }


    // ✅ Правильный вызов: OK и закрытие модалки → вернуться на нужный экран
    const successMsg = editMode ? i18n[lang].adEdited : i18n[lang].adSentForReview;
    const returnCallback = () => {
      if (editMode && previousEditScreen === 'screen-myads') {
        setAdSubmitProgress(false); // Явно скрываем прелоадер перед показом экрана
        hideAllScreens();
        show($('screen-myads'));
        loadMyAds(true); // skipPreloader = true
        previousEditScreen = null;
      } else {
        setAdSubmitProgress(false);
        showMainMenu();
      }
    };
    openModal(
      i18n[lang].doneTitle,
      successMsg,
      [{ text: 'OK', onClick: returnCallback }],
      { onClose: returnCallback }
    );

  } catch (e) {
    openModal(i18n[lang].failedToSaveAd + (e.message ? `: ${e.message}` : ''), '');
  } finally {
    setAdSubmitProgress(false);
  }
};

async function loadEditAd(ad) {
  editingFrozenAd = String(ad.platform) === '2';
  document.querySelectorAll('#platform-buttons .seg').forEach(btn => { btn.disabled = false; btn.title = ''; });
  selectedPlatform = editingFrozenAd ? '2' : ad.platform;
  editCost = ad.cost || 0; // Store the cost of the current ad being edited
  
  // Сохраняем оригинальные данные для отслеживания изменений
  originalAdData = {
    text: ad.text,
    priority: ad.priority,
    platform: ad.platform,
    comments: ad.comments == 1,
    footer: ad.footer || 'top',
    videoUrl: ad.videoUrl || ''
  };
  
  // Set ad name in the screen title or create a display element
  const screenTitle = document.querySelector('#screen-create .screen__title');
  if (screenTitle) {
    const lang = localStorage.getItem(LS.lang) || 'ru';
    screenTitle.textContent = `${i18n[lang].editTitle || 'Редактировать рекламу'}: ${ad.name}`;
  }
  
  const adTextEditor = $('ad-text');
  const adTextField = adTextEditor.closest('.field');
  if (adTextField) adTextField.hidden = false;
  adTextEditor.hidden = false;
  adTextEditor.style.display = 'block';
  adTextEditor.innerHTML = parseFormattedText(ad.text || '');
  document.querySelectorAll('.format-toolbar-modern, .format-toolbar').forEach(toolbar => {
    toolbar.hidden = false;
    toolbar.style.display = 'flex';
  });
  currentVideoUrl = ad.videoUrl || '';
  const currentVideo = $('current-video') || document.createElement('div');
  currentVideo.id = 'current-video';
  if (currentVideoUrl) {
    currentVideo.innerHTML = `<a href="${currentVideoUrl}" target="_blank">${i18n[localStorage.getItem(LS.lang) || 'ru'].videoLabel}</a>`;
    const videoField = document.querySelector('.field [data-i18n="videoLabel"]').parentNode;
    videoField.appendChild(currentVideo);
    show(currentVideo);
  }
  commentsEnabled = ad.comments == 1;
  $('toggle-comments-ico').className = commentsEnabled ? 'fa-solid fa-toggle-on fa-2xl' : 'fa-solid fa-toggle-off fa-2xl';
  const prioBtn = document.querySelector(`#priority-buttons .seg[data-value="${ad.priority}"]`);
  if (prioBtn) {
    document.querySelectorAll('#priority-buttons .seg').forEach(x => x.classList.remove('active'));
    prioBtn.classList.add('active');
    selectedPriority = ad.priority;
  }
  const platBtn = document.querySelector(`#platform-buttons .seg[data-value="${ad.platform}"]`);
  if (platBtn) {
    document.querySelectorAll('#platform-buttons .seg').forEach(x => x.classList.remove('active'));
    platBtn.classList.add('active');
    selectedPlatform = ad.platform;
  }
  document.querySelectorAll('#ad-footer-controls .btn').forEach(x => x.classList.remove('active'));
  if (ad.footer) {
    const footerBtn = $(`footer-${ad.footer}`);
    if (footerBtn) footerBtn.classList.add('active');
    footer = ad.footer;
  } else {
    const footerTop = $('footer-top');
    if (footerTop) footerTop.classList.add('active');
    footer = 'top';
  }
  if (editStatus === 'approved') {
    const footerField = document.querySelector('.field [data-i18n="adFooterLabel"]').parentNode;
    if (footerField) footerField.hidden = true;
  }
  if (getPlainText($('ad-text'))) {
    hide($('ad-footer-empty'));
    show($('ad-footer-controls'));
  }
  
  // Для rejected рекламы отключаем кнопку, пока нет изменений
  if (editStatus === 'rejected') {
    $('btn-create-ad').disabled = true;
  }
}

// Helper to initialize token display in settings
function initTokenDisplay() {
  const token = localStorage.getItem(LS.token);
  const tokenEl = $('user-token');
  const btnCopy = $('btn-copy-token');
  if (!tokenEl || !btnCopy) return;
  
  // Show masked token with dots
  const masked = '•'.repeat(token.length);
  tokenEl.textContent = masked;
  tokenEl.dataset.revealed = 'false';
  
  // Update button text to "Show"
  const span = btnCopy.querySelector('span');
  if (span) {
    const lang = localStorage.getItem(LS.lang) || 'ru';
    span.textContent = i18n[lang].show || 'Показать';
    span.dataset.isShow = 'true';
  }
}

// Helper to initialize Telegram ID display in settings
function initTelegramIdDisplay() {
  const idEl = $('user-telegram-id');
  const button = $('btn-copy-telegram-id');
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (!idEl || !button) return;
  if (!hasTelegramId) {
    idEl.textContent = i18n[lang].notDefined || 'Не определено';
    idEl.dataset.revealed = 'true';
    button.disabled = true;
    const label = button.querySelector('span');
    if (label) label.textContent = i18n[lang].copy || 'Копировать';
    return;
  }
  idEl.textContent = '•'.repeat(String(telegramUserId).length);
  idEl.dataset.revealed = 'false';
  button.disabled = false;
  const label = button.querySelector('span');
  if (label) label.textContent = i18n[lang].show || 'Показать';
}
/* ========== SETTINGS ========== */
$('btn-copy-token').onclick = () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const token = localStorage.getItem(LS.token);
  const tokenEl = $('user-token');
  const span = $('btn-copy-token').querySelector('span');
  const isRevealed = tokenEl.dataset.revealed === 'true';
  
  if (!isRevealed) {
    // Show token
    tokenEl.textContent = token;
    tokenEl.dataset.revealed = 'true';
    if (span) span.textContent = i18n[lang].copy || 'Скопировать';
  } else {
    // Copy token to clipboard
    copyTextCompat(token || '—').then(() => {
      if (span) {
        span.textContent = i18n[lang].copied || 'Скопировано';
        setTimeout(() => { 
          span.textContent = i18n[lang].copy || 'Скопировать'; 
        }, 3000);
      }
    }).catch(() => {
      openModal(i18n[lang].failedToCopy, '');
    });
  }
};

$('btn-copy-telegram-id').onclick = async () => {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const telegramId = String(telegramUserId);
  const idEl = $('user-telegram-id');
  const button = $('btn-copy-telegram-id');
  const label = button?.querySelector('span');
  if (!hasTelegramId || !idEl || !button) return;
  if (idEl.dataset.revealed !== 'true') {
    idEl.textContent = telegramId;
    idEl.dataset.revealed = 'true';
    if (label) label.textContent = i18n[lang].copy || 'Скопировать';
    return;
  }
  try {
    await copyTextCompat(telegramId);
    if (label) {
      label.textContent = i18n[lang].copied || 'Скопировано';
      setTimeout(() => { if (label.isConnected) label.textContent = i18n[lang].copy || 'Скопировать'; }, 3000);
    }
  } catch (_) {
    openModal(i18n[lang].failedToCopy || 'Не удалось скопировать.', '');
  }
};

document.querySelectorAll('#settings-lang-buttons .seg').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#settings-lang-buttons .seg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const lang = b.dataset.value;
    localStorage.setItem(LS.lang, lang);
    applyLang(lang);
  };
});

document.querySelectorAll('#settings-theme-buttons .seg').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#settings-theme-buttons .seg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const theme = b.dataset.value;
    localStorage.setItem(LS.theme, theme);
    applyTheme(theme);
  };
});

// App size (fullscreen) setting
const APP_SIZE_LS = 'appSize';

function applyAppSize(size) {
  if (!tg) return;
  const isiPhone = /iPhone/i.test(navigator.userAgent);
  if (size === 'fullscreen') {
    try {
      // use modern requestFullscreen if available
      if (typeof tg.requestFullscreen === 'function') {
        tg.requestFullscreen();
      } else if (typeof tg.web_app_request_fullscreen === 'function') {
        tg.web_app_request_fullscreen();
      } else if (typeof tg.request_fullscreen === 'function') {
        tg.request_fullscreen();
      }
    } catch (e) {
      console.warn('fullscreen request failed', e);
    }
    if (isiPhone) document.body.classList.add('iphone-fullscreen');
  } else {
    try {
      // exit: first try expand to restore original size, then exitFullscreen
      if (typeof tg.expand === 'function') {
        tg.expand();
      }
      if (typeof tg.exitFullscreen === 'function') {
        tg.exitFullscreen();
      } else if (typeof tg.exit_fullscreen === 'function') {
        tg.exit_fullscreen();
      } else if (typeof tg.exitFullScreen === 'function') {
        tg.exitFullScreen();
      }
    } catch (e) {
      console.warn('exit fullscreen failed', e);
    }
    if (isiPhone) document.body.classList.remove('iphone-fullscreen');
  }
}

document.querySelectorAll('#settings-size-buttons .seg').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#settings-size-buttons .seg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const size = b.dataset.value;
    localStorage.setItem(APP_SIZE_LS, size);
    applyAppSize(size);
  };
});

/* ========== CLOSING CONFIRMATION SETTING ========== */
const CLOSING_CONFIRMATION_LS = 'closingConfirmationEnabled';

function applyClosingConfirmation(enabled) {
  if (!tg) return;
  if (enabled) {
    tg.enableClosingConfirmation();
  } else {
    tg.disableClosingConfirmation();
  }
}

document.querySelectorAll('#settings-closing-confirmation-buttons .seg').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#settings-closing-confirmation-buttons .seg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const enabled = b.dataset.value === 'enable';
    localStorage.setItem(CLOSING_CONFIRMATION_LS, enabled ? 'true' : 'false');
    applyClosingConfirmation(enabled);
  };
});

/* ========== SETTINGS BUTTON POSITION SETTING ========== */
const SETTINGS_BTN_POSITION_LS = 'settingsButtonPosition';

function applySettingsButtonPosition(offset) {
  const btn = $('btn-open-settings');
  if (!btn) return;
  btn.style.marginRight = (-offset) + 'px';
}

const settingsButtonPositionInput = $('settings-button-position');
const settingsButtonPositionNumber = $('settings-button-position-number');
if (settingsButtonPositionInput) {
  settingsButtonPositionInput.oninput = () => {
    const offset = parseInt(settingsButtonPositionInput.value);
    const valueSpan = $('settings-button-position-value');
    if (valueSpan) valueSpan.textContent = offset + 'px';
    if (settingsButtonPositionNumber) settingsButtonPositionNumber.value = offset;
    localStorage.setItem(SETTINGS_BTN_POSITION_LS, offset);
    applySettingsButtonPosition(offset);
  };
}

if (settingsButtonPositionNumber) {
  settingsButtonPositionNumber.onchange = () => {
    const min = parseInt(settingsButtonPositionNumber.min);
    const max = parseInt(settingsButtonPositionNumber.max);
    const offset = Math.min(max, Math.max(min, parseInt(settingsButtonPositionNumber.value) || 0));
    settingsButtonPositionNumber.value = offset;
    settingsButtonPositionInput.value = offset;
    localStorage.setItem(SETTINGS_BTN_POSITION_LS, offset);
    applySettingsButtonPosition(offset);
  };
}

/* ========== APP TITLE POSITION SETTING ========== */
const APP_TITLE_POSITION_LS = 'appTitlePosition';

function applyAppTitlePosition(offset) {
  const appmark = $('app-title')?.closest('.appmark');
  if (!appmark) return;
  appmark.style.marginLeft = offset + 'px';
}

const appTitlePositionInput = $('app-title-position');
const appTitlePositionNumber = $('app-title-position-number');
if (appTitlePositionInput) {
  appTitlePositionInput.oninput = () => {
    const offset = parseInt(appTitlePositionInput.value);
    const valueSpan = $('app-title-position-value');
    if (valueSpan) valueSpan.textContent = offset + 'px';
    if (appTitlePositionNumber) appTitlePositionNumber.value = offset;
    localStorage.setItem(APP_TITLE_POSITION_LS, offset);
    applyAppTitlePosition(offset);
  };
}

if (appTitlePositionNumber) {
  appTitlePositionNumber.onchange = () => {
    const min = parseInt(appTitlePositionNumber.min);
    const max = parseInt(appTitlePositionNumber.max);
    const offset = Math.min(max, Math.max(min, parseInt(appTitlePositionNumber.value) || 0));
    appTitlePositionNumber.value = offset;
    appTitlePositionInput.value = offset;
    localStorage.setItem(APP_TITLE_POSITION_LS, offset);
    applyAppTitlePosition(offset);
  };
}

/* ========== INIT SETTINGS SCREEN ========== */
function initSettingsScreen() {
  // Initialize closing confirmation setting
  const closingConfirmationEnabled = localStorage.getItem(CLOSING_CONFIRMATION_LS) === 'true';
  const closingConfirmationValue = closingConfirmationEnabled ? 'enable' : 'disable';
  document.querySelectorAll('#settings-closing-confirmation-buttons .seg').forEach(b => {
    if (b.dataset.value === closingConfirmationValue) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  // Initialize settings button position
  const settingsButtonPosition = parseInt(localStorage.getItem(SETTINGS_BTN_POSITION_LS) || '0');
  const settingsButtonInput = $('settings-button-position');
  if (settingsButtonInput) {
    settingsButtonInput.value = settingsButtonPosition;
    if (settingsButtonPositionNumber) settingsButtonPositionNumber.value = settingsButtonPosition;
    const valueSpan = $('settings-button-position-value');
    if (valueSpan) valueSpan.textContent = settingsButtonPosition + 'px';
    applySettingsButtonPosition(settingsButtonPosition);
  }

  // Initialize app title position
  const appTitlePosition = parseInt(localStorage.getItem(APP_TITLE_POSITION_LS) || '0');
  const appTitleInput = $('app-title-position');
  if (appTitleInput) {
    appTitleInput.value = appTitlePosition;
    if (appTitlePositionNumber) appTitlePositionNumber.value = appTitlePosition;
    const valueSpan = $('app-title-position-value');
    if (valueSpan) valueSpan.textContent = appTitlePosition + 'px';
    applyAppTitlePosition(appTitlePosition);
  }
}

/* ========== MY ADS ========== */
const FREEZE_AD_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyHpEYf3sv7CGlAJ6c3vTdMw4TfLjCeeli90dtQFiA4EDc_ua30JEFPq7aAqV4wvDdG/exec';
const FROZEN_AD_PLATFORMS_LS = 'frozenAdPlatforms';

function getFrozenAdPlatforms() {
  try {
    return JSON.parse(localStorage.getItem(FROZEN_AD_PLATFORMS_LS) || '{}');
  } catch {
    return {};
  }
}

function saveFrozenAdPlatform(adName, platform) {
  const platforms = getFrozenAdPlatforms();
  platforms[adName] = platform;
  localStorage.setItem(FROZEN_AD_PLATFORMS_LS, JSON.stringify(platforms));
}

async function sendFreezeRequest(payload) {
  const response = await fetch(FREEZE_AD_WEB_APP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow'
  });
  const data = await response.json();
  if (data.status !== 'success') {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

async function toggleAdFreeze(ad, button) {
  if (isAdminRestrictionActive('freeze_block')) {
    openModal(buyAdUiText('Действие недоступно', 'Action unavailable'), buyAdUiText('Заморозка рекламы для этого аккаунта отключена.', 'Ad freezing is disabled for this account.'));
    return;
  }
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const frozen = String(ad.platform) === '2';
  button.disabled = true;
  showPreloader();

  try {
    if (frozen) {
      const originalPlatform = getFrozenAdPlatforms()[ad.name];
      if (!originalPlatform) {
        throw new Error(i18n[lang].originalPlatformUnavailable);
      }
      await sendFreezeRequest({
        action: 'getBack',
        search: getUserID(),
        change: originalPlatform
      });
      ad.platform = originalPlatform;
      const platforms = getFrozenAdPlatforms();
      delete platforms[ad.name];
      localStorage.setItem(FROZEN_AD_PLATFORMS_LS, JSON.stringify(platforms));
      button.textContent = i18n[lang].freeze;
      const platformText = button.closest('.ad-card')?.querySelector('.ad-platform-value');
      if (platformText) platformText.textContent = originalPlatform;
    } else {
      saveFrozenAdPlatform(ad.name, ad.platform);
      await sendFreezeRequest({ searchValue: getUserID() });
      ad.platform = '2';
      button.textContent = i18n[lang].unfreeze;
      const platformText = button.closest('.ad-card')?.querySelector('.ad-platform-value');
      if (platformText) platformText.textContent = i18n[lang].nowhere;
    }
    const statusText = button.closest('.ad-card')?.querySelector('.ad-status-value');
    if (statusText) {
      statusText.textContent = String(ad.platform) === '2'
        ? i18n[lang].frozenStatus
        : i18n[lang].approvedStatus;
    }
    openModal(i18n[lang].doneTitle, i18n[lang].freezeSuccess);
  } catch (error) {
    openModal(i18n[lang].attentionTitle, `${i18n[lang].freezeError}: ${error.message}`);
  } finally {
    button.disabled = false;
    hidePreloader();
  }
}

function openAdStatistics(ad) {
  if (isAdminRestrictionActive('block_stats')) {
    openModal(buyAdUiText('Статистика недоступна', 'Statistics unavailable'), buyAdUiText('Просмотр статистики для этого аккаунта отключён.', 'Statistics access is disabled for this account.'));
    return;
  }
  statisticsPreviousScreen = document.querySelector('.screen:not([hidden])')?.id || 'screen-myads';
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const views = ad.views || 0;
  const clicks = ad.linkClicks || 0;
  $('ad-statistics-name').textContent = ad.name || '—';
  const createdField = $('ad-statistics-created-field');
  const createdLabel = $('ad-statistics-created');
  const rawCreatedDate = ad.createdAt || ad.created_at || ad.createdDate || ad.dateCreated || ad.creationDate || ad.timestamp || ad.created || ad.date || '';
  let createdDate = null;
  if (rawCreatedDate !== '') {
    const candidate = typeof rawCreatedDate === 'number' && rawCreatedDate < 1000000000000 ? new Date(rawCreatedDate * 1000) : new Date(rawCreatedDate);
    if (!Number.isNaN(candidate.getTime())) createdDate = candidate;
  }
  if (createdDate && createdField && createdLabel) {
    createdLabel.textContent = buyAdUiText('Реклама создана в: ', 'Ad created: ') + String(createdDate.getDate()).padStart(2, '0') + '.' + String(createdDate.getMonth() + 1).padStart(2, '0') + '.' + createdDate.getFullYear();
    createdField.hidden = false;
  } else if (createdField) createdField.hidden = true;
  $('ad-statistics-views').textContent = formatNumber(views);
  $('ad-statistics-clicks').textContent = `${formatNumber(clicks)} ${pluralClicks(clicks, lang)}`;
  hideAllScreens();
  show($('screen-ad-statistics'));
}

const REJECTION_REASONS_FILE_API = 'https://api.github.com/repos/hello23445/buyAd/contents/rejection-reasons.json';
const REJECTION_REASONS_RAW_URL = 'https://raw.githubusercontent.com/hello23445/buyAd/main/rejection-reasons.json';
const GITHUB_AUTH_TOKEN_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzTDNI5q2qAUWHoXsm5KJWlnrv0ivvK5LI6Gbevp9A-u31L48D0wZbWuDnD-X52vo-MOA/exec';

function rejectionReasonKey(userID, adName) {
  return String(userID || '').trim() + '::' + String(adName || '').trim().toLowerCase();
}

async function loadStoredRejectionReasons() {
  try {
    const response = await fetch(REJECTION_REASONS_RAW_URL + '?t=' + Date.now(), { cache: 'no-store' });
    if (!response.ok) return {};
    const data = await response.json();
    return data && data.rejections && typeof data.rejections === 'object' ? data.rejections : {};
  } catch (error) {
    console.warn('Could not load stored rejection reasons:', error);
    return {};
  }
}

async function saveRejectionReasonToGitHub(userID, adName, reason, adminName) {
  const authResponse = await fetch(GITHUB_AUTH_TOKEN_ENDPOINT, { cache: 'no-store' });
  if (!authResponse.ok) throw new Error('Не удалось получить разрешение GitHub.');
  const authData = await authResponse.json();
  if (!authData?.token) throw new Error('Не получен токен GitHub.');

  const key = rejectionReasonKey(userID, adName);
  const entry = {
    userID: String(userID || ''),
    adName: String(adName || ''),
    reason: String(reason || '').trim(),
    adminName: String(adminName || '').trim(),
    updatedAt: new Date().toISOString()
  };

  // Повторяем один раз при конфликте, чтобы не затереть причины, сохранённые параллельно.
  for (let attempt = 0; attempt < 2; attempt++) {
    const fileResponse = await fetch(REJECTION_REASONS_FILE_API, {
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + authData.token }
    });
    if (!fileResponse.ok) throw new Error('Не удалось прочитать файл причин отказа в GitHub.');
    const file = await fileResponse.json();
    let data = { rejections: {} };
    try {
      const decoded = decodeURIComponent(escape(atob(String(file.content || '').replace(/\n/g, ''))));
      data = JSON.parse(decoded);
    } catch (_) {}
    if (!data.rejections || typeof data.rejections !== 'object') data.rejections = {};
    data.rejections[key] = entry;

    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(data, null, 2) + '\n')));
    const saveResponse = await fetch(REJECTION_REASONS_FILE_API, {
      method: 'PUT',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + authData.token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'Save ad rejection reason',
        content: encoded,
        sha: file.sha
      })
    });
    if (saveResponse.ok) return true;
    if (saveResponse.status !== 409 && saveResponse.status !== 422) {
      const errorData = await saveResponse.json().catch(() => ({}));
      throw new Error(errorData.message || 'Не удалось сохранить причину отказа в GitHub.');
    }
  }
  throw new Error('Файл причин отказа изменился одновременно. Повторите отклонение рекламы.');
}

async function loadMyAds(skipPreloader = false, ipHistoryTrigger = '') {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (!skipPreloader) showPreloader();
  const list = $('myads-list');
  if (isGasDisabled()) {
    list.innerHTML = '';
    show($('myads-empty'));
    if (!skipPreloader) hidePreloader();
    return [];
  }
  
  // Не очищаем список если это скрытая загрузка в фоне
  if (!skipPreloader) {
    list.innerHTML = '';
  }
  
  try {
    const pendingRes = await fetch(`${GAS_SYS_URL}?action=getMyPending&userID=${getUserID()}`);
    const pending = await pendingRes.json();
    const approvedRes = await fetch(`${GAS_ADS_URL}?action=getMyAds&userID=${getUserID()}`);
    const approved = await approvedRes.json();
    const allAds = [...pending, ...approved];
    const storedRejectionReasons = await loadStoredRejectionReasons();
    if (ipHistoryTrigger === 'manual_refresh' && isTokenCreateBlocked()) recordCurrentIpHistory('restricted_user_manual_my_ads_refresh');
    if (ipHistoryTrigger === 'app_entry' && isTokenCreateBlocked() && allAds.length === 0) {
      const lastEntryLog = Number(localStorage.getItem(IP_ENTRY_HISTORY_KEY) || 0);
      if (Date.now() - lastEntryLog >= IP_ENTRY_HISTORY_INTERVAL) {
        localStorage.setItem(IP_ENTRY_HISTORY_KEY, String(Date.now()));
        recordCurrentIpHistory('restricted_user_app_entry_no_ads');
      }
    }
    
    // Теперь обновляем список (очищаем только перед заполнением)
    list.innerHTML = '';
    
    if (allAds.length === 0) {
      show($('myads-empty'));
    } else {
      hide($('myads-empty'));
      let adDeleteSelectionMode = false;
      const selectedAdNames = new Set();
      let deleteSelectionToolbar = null;

      const updateDeleteSelectionToolbar = () => {
        if (!deleteSelectionToolbar) return;
        const count = selectedAdNames.size;
        const deleteButton = deleteSelectionToolbar.querySelector('.delete-selected-ads-btn');
        if (deleteButton) {
          deleteButton.disabled = count === 0;
          deleteButton.textContent = lang === 'ru'
            ? `Удалить выбранные (${count})`
            : `Delete selected (${count})`;
        }
      };

      const leaveAdDeleteSelectionMode = () => {
        adDeleteSelectionMode = false;
        selectedAdNames.clear();
        if (deleteSelectionToolbar) deleteSelectionToolbar.remove();
        deleteSelectionToolbar = null;
        list.querySelectorAll('.ad-delete-checkbox').forEach(input => {
          input.checked = false;
          input.closest('.ad-delete-select-label')?.remove();
        });
        list.querySelectorAll('.ad-card .delete-btn').forEach(button => {
          button.hidden = false;
        });
        const deleteAllCard = list.querySelector('.delete-all-card');
        if (deleteAllCard) deleteAllCard.hidden = false;
      };

      const enterAdDeleteSelectionMode = initialName => {
        if (!adDeleteSelectionMode) {
          adDeleteSelectionMode = true;
          deleteSelectionToolbar = document.createElement('div');
          deleteSelectionToolbar.className = 'card ad-delete-selection-toolbar';
          deleteSelectionToolbar.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;position:sticky;top:8px;z-index:5;';
          const hint = document.createElement('span');
          hint.className = 'hint';
          hint.style.cssText = 'flex:1 1 100%;margin:0;';
          hint.textContent = lang === 'ru'
            ? 'Отметьте рекламы для удаления. Рекламы на проверке выбрать нельзя.'
            : 'Select ads to delete. Ads under review cannot be selected.';
          const cancelButton = document.createElement('button');
          cancelButton.type = 'button';
          cancelButton.className = 'btn btn--ghost';
          cancelButton.textContent = lang === 'ru' ? 'Отмена' : 'Cancel';
          cancelButton.onclick = leaveAdDeleteSelectionMode;
          const deleteButton = document.createElement('button');
          deleteButton.type = 'button';
          deleteButton.className = 'btn btn--danger delete-selected-ads-btn';
          deleteButton.disabled = true;
          deleteButton.onclick = deleteSelectedAds;
          deleteSelectionToolbar.append(hint, cancelButton, deleteButton);
          list.prepend(deleteSelectionToolbar);

          list.querySelectorAll('.ad-card .delete-btn').forEach(button => {
            button.hidden = true;
          });
          const deleteAllCard = list.querySelector('.delete-all-card');
          if (deleteAllCard) deleteAllCard.hidden = true;

          list.querySelectorAll('.ad-card').forEach(card => {
            const nameLine = card.querySelector('.ad-name-line');
            if (!nameLine) return;
            const adName = card.dataset.adName;
            const item = allAds.find(entry => entry.name === adName);
            const isPending = (item?.status || 'approved') === 'pending';
            const label = document.createElement('label');
            label.className = 'ad-delete-select-label';
            label.style.cssText = 'display:inline-flex;align-items:center;gap:7px;margin-right:8px;vertical-align:middle;cursor:' + (isPending ? 'not-allowed' : 'pointer') + ';opacity:' + (isPending ? '.5' : '1'); 
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'ad-delete-checkbox';
            checkbox.value = adName;
            checkbox.disabled = isPending;
            checkbox.style.cssText = 'width:20px;height:20px;margin:0;vertical-align:middle;';
            checkbox.addEventListener('change', () => {
              if (checkbox.checked) selectedAdNames.add(adName);
              else selectedAdNames.delete(adName);
              updateDeleteSelectionToolbar();
            });
            label.appendChild(checkbox);
            nameLine.prepend(label);
          });
        }
        const targetCard = Array.from(list.querySelectorAll('.ad-card'))
          .find(card => card.dataset.adName === initialName);
        const targetCheckbox = targetCard?.querySelector('.ad-delete-checkbox');
        if (targetCheckbox && !targetCheckbox.disabled) {
          targetCheckbox.checked = true;
          selectedAdNames.add(initialName);
        }
        updateDeleteSelectionToolbar();
      };

      const deleteSelectedAds = async () => {
        if (isAdminRestrictionActive('delete_block')) {
          openModal(buyAdUiText('Удаление недоступно', 'Deletion unavailable'), buyAdUiText('Удаление рекламы для этого аккаунта отключено.', 'Ad deletion is disabled for this account.'));
          return;
        }
        const namesToDelete = allAds
          .filter(item => selectedAdNames.has(item.name) && (item.status || 'approved') !== 'pending')
          .map(item => item.name);
        if (!namesToDelete.length) return;

        const rejectedNames = namesToDelete.filter(name =>
          allAds.some(item => item.name === name && item.status === 'rejected')
        );
        const regularNames = namesToDelete.filter(name => !rejectedNames.includes(name));

        showPreloader();
        try {
          const sendDeleteBatch = async (names, rejected) => {
            if (!names.length) return;
            const deleteUrl = rejected ? DELETE_REJECTED_ADS_GAS_URL : DELETE_ALL_MY_ADS_GAS_URL;
            await fetch(deleteUrl, {
              method: 'POST',
              mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({ elements: names, rejected })
            });
          };

          await sendDeleteBatch(regularNames, false);
          await sendDeleteBatch(rejectedNames, true);
          await new Promise(resolve => setTimeout(resolve, 1200));
          const refreshedAds = await loadMyAds(true);
          if (!Array.isArray(refreshedAds)) {
            throw new Error(lang === 'ru'
              ? 'Запрос отправлен, но не удалось проверить результат. Обновите список реклам.'
              : 'The request was sent, but the result could not be verified. Refresh your ads list.');
          }
          const remainingNames = new Set(refreshedAds.map(item => item.name));
          const notDeleted = namesToDelete.filter(name => remainingNames.has(name));
          if (notDeleted.length) {
            throw new Error(lang === 'ru'
              ? 'Не удалось подтвердить удаление: ' + notDeleted.join(', ')
              : 'Could not verify deletion: ' + notDeleted.join(', '));
          }
          window.__buyAdAdsCountNeedsRefresh = true;
          await updateAdsCount();
        } catch (error) {
          console.error('Failed to delete selected ads:', error);
          openModal(
            i18n[lang].attentionTitle || (lang === 'ru' ? 'Внимание' : 'Attention'),
            (lang === 'ru' ? 'Не удалось удалить выбранные рекламы: ' : 'Could not delete selected ads: ') + (error.message || String(error))
          );
        } finally {
          hidePreloader();
        }
      };

      allAds.forEach(ad => {
        const status = ad.status || 'approved';
        const statusClass = status === 'pending' ? 'pill--pending' : (status === 'rejected' ? 'pill--danger' : 'pill--success');
        const frozen = String(ad.platform) === '2';
        const statusText = frozen && status === 'approved'
          ? i18n[lang].frozenStatus
          : (i18n[lang][status + 'Status'] || status);
        const commentsText = ad.comments == 1 ? i18n[lang].enabled : i18n[lang].disabled;
        const footerText = !ad.footer ? i18n[lang].noFooter : (ad.footer === 'top' ? i18n[lang].footerTop : i18n[lang].footerBottom);
        const platformDisplay = frozen ? i18n[lang].nowhere : ad.platform;
        const platformRow = document.querySelector(`#platform-list .platform-row[data-value="${ad.platform}"]`);
        const platformUsers = platformRow ? ` (${platformRow.querySelector('div:last-child').textContent})` : '';
        // GAS может возвращать причину под разными именами в зависимости от источника рекламы.
        const storedRejectionEntry = storedRejectionReasons[
          rejectionReasonKey(ad.userID || ad.userId || ad.telegramId || getUserID(), ad.name)
        ];
        const hasStoredRejection = status === 'rejected'
          && storedRejectionEntry
          && typeof storedRejectionEntry === 'object';
        const rejectionReason = hasStoredRejection
          ? String(storedRejectionEntry.reason || '').trim()
          : '';
        const reviewerName = hasStoredRejection
          ? String(storedRejectionEntry.adminName || '').trim()
          : '';
        const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
          '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);

        const card = document.createElement('div');
        card.className = 'card ad-card';
        card.dataset.adName = ad.name;
        card.innerHTML = `
          <p class="ad-name-line"><strong>${i18n[lang].adName}:</strong> <span>${ad.name}</span>
            <button class="btn btn--ghost copy-name-btn" type="button" style="padding: 4px 8px; font-size: 12px; margin-left: 8px;">
              <i class="fa-solid fa-copy"></i>
            </button>
          </p>
          <p><strong>${i18n[lang].adTextLabel}:</strong> <span class="ad-text-formatted">${parseFormattedText(ad.text)}</span></p>
          <p><strong>${i18n[lang].videoLabel}:</strong> <a href="${ad.videoUrl}" target="_blank">ссылка</a></p>
          <p><strong>${i18n[lang].footerLabel}:</strong> ${footerText}</p>
          <p><strong>${i18n[lang].platformLabel}:</strong> <span class="ad-platform-value">${platformDisplay}</span> ${frozen ? '' : platformUsers}</p>
          <p><strong>${i18n[lang].priorityLabel}:</strong> ${ad.priority}</p>
          <p><strong>${i18n[lang].commentsLabel}:</strong> ${commentsText}</p>
          <p><strong>${i18n[lang].status}:</strong> <span class="ad-status-value">${statusText}</span></p>
${hasStoredRejection ? `<p><strong>${i18n[lang].rejectedReasonLabel || 'Причина отказа'}:</strong> ${rejectionReason ? escapeHtml(rejectionReason) : (lang === 'ru' ? 'Не указана' : 'Not provided')}</p>${reviewerName ? `<p><strong>${i18n[lang].reviewedByLabel || 'Проверен админом'}:</strong> ${escapeHtml(reviewerName)}</p>` : ''}` : ''}
          <div class="row" style="gap: 8px; margin-top: 12px;">
            <button class="btn btn--ghost edit-btn" style="flex: 1;">${i18n[lang].edit}</button>
            <button class="btn btn--danger delete-btn" style="flex: 1;" ${status === 'pending' ? 'disabled' : ''}>${i18n[lang].delete}</button>
          </div>
          ${status === 'approved' ? `<div class="row row--wrap ad-actions-secondary"><button class="btn statistics-btn" type="button">${i18n[lang].statistics}</button><button class="btn freeze-btn" type="button">${frozen ? i18n[lang].unfreeze : i18n[lang].freeze}</button></div>` : ''}
        `;
        
        // Copy name button
        card.querySelector('.copy-name-btn').onclick = () => {
          navigator.clipboard.writeText(ad.name).then(() => {
            const btn = card.querySelector('.copy-name-btn');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i>';
            setTimeout(() => {
              btn.innerHTML = originalHTML;
            }, 2000);
          });
        };
        
        card.querySelector('.edit-btn').onclick = () => {
          const token = localStorage.getItem(LS.token);
          const isBannedFromAds = banForeverAds.includes(token) || isTokenCreateBlocked();
          if (isEditingDisabledGlobally()) {
            showFeatureBlockedModal('edit');
            return;
          }
          if (isBannedFromAds) {
            showFeatureBlockedModal('create');
            return;
          }
          editMode = true;
          editName = ad.name;
          editStatus = status;
          previousEditScreen = 'screen-myads'; // Remember we came from My Ads
          hideAllScreens();
          show($('screen-create'));
          $('btn-create-ad').querySelector('span').textContent = i18n[lang].saveChanges;
          $('crystals-in-create').textContent = formatNumber(currentCrystals);
          loadEditAd(ad);
        };
        if (status === 'approved') {
          card.querySelector('.statistics-btn').onclick = () => openAdStatistics(ad);
          card.querySelector('.freeze-btn').onclick = () => toggleAdFreeze(ad, card.querySelector('.freeze-btn'));
        }
        card.querySelector('.delete-btn').onclick = () => {
          enterAdDeleteSelectionMode(ad.name);
        };
        list.appendChild(card);
      });
      
      // Add "Delete All" button if there are ads
      if (allAds.length > 0) {
        const hasPending = allAds.some(ad => ad.status === 'pending');
        const hasNonRejected = allAds.some(ad => ad.status !== 'rejected');
        const deleteAllCard = document.createElement('div');
        deleteAllCard.className = 'card delete-all-card';
        deleteAllCard.innerHTML = `
          <button id="delete-all-btn" class="btn btn--danger btn--full" type="button" ${hasPending || !hasNonRejected ? 'disabled' : ''}>
            ${i18n[lang].deleteAll || 'Удалить все рекламы'}
          </button>
        `;
        list.appendChild(deleteAllCard);
        
        $('delete-all-btn').onclick = async () => {
          if (isAdminRestrictionActive('delete_block')) {
            openModal(buyAdUiText('Удаление недоступно', 'Deletion unavailable'), buyAdUiText('Удаление рекламы для этого аккаунта отключено.', 'Ad deletion is disabled for this account.'));
            return;
          }
          const confirmed = await new Promise(resolve => {
            openModal(i18n[lang].confirmTitle, i18n[lang].deleteAll + '?', [
              { text: i18n[lang].cancel, class: 'btn btn--ghost', onClick: () => resolve(false) },
              { text: i18n[lang].yes, class: 'btn btn--danger', onClick: () => resolve(true) }
            ]);
          });
          if (!confirmed) return;
          showPreloader();
          try {
            // Удаляем только те рекламы, которые не отклонены
            // Для каждой рекламы передаем rejected флаг: false (так как они не отклонены)
            const adsToDelete = allAds
              .filter(ad => ad.status !== 'rejected')
              .map(ad => ad.name);
            
            const payload = {
              elements: adsToDelete,
              rejected: false
            };
            
            console.log('[DELETE ALL] Ads to delete:', adsToDelete);
            const rejectedAdsInfo = allAds.filter(ad => ad.status === 'rejected').map(ad => ad.name);
            if (rejectedAdsInfo.length > 0) {
              console.log('[DELETE ALL] Skipping rejected ads:', rejectedAdsInfo);
            }
            
            // send plain text JSON to avoid preflight
            const payloadAll = {
              elements: adsToDelete,
              rejected: false
            };
            const response = await fetch(DELETE_ALL_MY_ADS_GAS_URL, {
              method: 'POST',
              mode: 'cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify(payloadAll)
            });
            
            const result = await response.json();
            if (result.status === 'success') {
              console.log('[SUCCESS] All non-rejected ads deleted successfully');
              await updateAdsCount();
              loadMyAds();
            } else {
              throw new Error(result.message || 'Delete all failed');
            }
          } catch (e) {
            console.error('Failed to delete all ads:', e);
          } finally {
            hidePreloader();
          }
        };
      }
    }
    return allAds;
  } catch (e) {
    console.warn('Failed to fetch my ads:', e);
    show($('myads-empty'));
    return null;
  } finally {
    hidePreloader();
  }
}

/* ========== APPROVE/REJECT ADS ========== */
async function approveAd(adName, status) {
  if (isGasDisabled()) {
    throw new Error(i18n[localStorage.getItem(LS.lang) || 'ru'].gasDisabled || 'GAS отключён');
  }
  const action = status === 'pending' ? 'approvePending' : 'approveAd';
  const url = status === 'pending' ? GAS_SYS_URL : GAS_ADS_URL;
  const response = await fetch(`${url}?action=${action}&adName=${encodeURIComponent(adName)}`);
  if (!response.ok) throw new Error('Failed to approve ad');
  return response.json();
}

async function rejectAd(adName, status) {
  if (isGasDisabled()) {
    throw new Error(i18n[localStorage.getItem(LS.lang) || 'ru'].gasDisabled || 'GAS отключён');
  }
  const action = status === 'pending' ? 'rejectPending' : 'rejectAd';
  const url = status === 'pending' ? GAS_SYS_URL : GAS_ADS_URL;
  const response = await fetch(`${url}?action=${action}&adName=${encodeURIComponent(adName)}`);
  if (!response.ok) throw new Error('Failed to reject ad');
  return response.json();
}

/* ========== CRYSTALS ========== */
let crystalsScreenLoaded = false;

function renderCrystalsButtons() {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  const container = $('crystals-buttons');
  if (!container) return;
  container.innerHTML = '';
  CRYSTALS_BUTTONS.forEach(item => {
    const b = document.createElement('button');
    b.className = 'btn btn--primary btn--full';
    b.innerHTML = i18n[lang].buyCrystalsBtn.replace('{crystals}', formatNumber(item.crystals)).replace('{price}', formatNumber(item.price));
    b.onclick = () => buyCrystals(item.crystals, item.price);
    container.appendChild(b);
  });
}

async function loadCrystals() {
  const loading = $('crystals-loading');
  const content = $('crystals-content');
  if (crystalsScreenLoaded) {
    if ($('crystals-now')) $('crystals-now').textContent = formatNumber(currentCrystals);
    renderCrystalsButtons();
    if (content) content.hidden = false;
    if (loading) loading.hidden = true;
    return;
  }
  if (loading) loading.hidden = false;
  if (content) content.hidden = true;
  try {
    // The lightweight startup page has already fetched the balance before index2.html opens.
    // Reuse that session result so the crystals menu is ready immediately.
    let startupBalance = null;
    try {
      const preload = JSON.parse(sessionStorage.getItem('buyAdStartupCrystals') || 'null');
      if (preload && Number.isFinite(Number(preload.balance)) && Date.now() - Number(preload.loadedAt || 0) < 120000) {
        startupBalance = Number(preload.balance);
        sessionStorage.removeItem('buyAdStartupCrystals');
      }
    } catch (_) {}
    currentCrystals = startupBalance === null ? await fetchCrystals() : startupBalance;
    $('crystals-now').textContent = formatNumber(currentCrystals);
    renderCrystalsButtons();
    crystalsScreenLoaded = true;
    if (content) content.hidden = false;
  } catch (error) {
    console.warn('Failed to load crystals screen:', error);
    const container = $('crystals-buttons');
    if (container) container.textContent = buyAdUiText('Не удалось загрузить данные. Попробуйте открыть раздел ещё раз.', 'Could not load data. Please reopen this section.');
  } finally {
    if (loading) loading.hidden = true;
  }
}

async function buyCrystals(amount, stars) {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  // Если платежи отключены в конфиге
  if (isPaymentsDisabled()) {
    openModal(i18n[lang].paymentsDisabled || 'Платежи временно отключены', '');
    return;
  }
  const formattedAmount = formatNumber(Number(amount));
  const formattedStars = formatNumber(Number(stars));
  const requestMessage = lang === 'ru'
    ? `Здравствуйте, мне бы хотелось оформить ${formattedAmount} кристаллов за ${formattedStars} телеграм звёзд в приложении бота @buyAdss_bot.`
    : `Hello, I would like to purchase ${formattedAmount} crystals for ${formattedStars} Telegram Stars in the @buyAdss_bot app.`;
  const body = document.createElement('div');
  body.className = 'stack-sm';
  const instruction = document.createElement('p');
  instruction.textContent = lang === 'ru'
    ? 'Необходимо перейти к нашему боту службы поддержки и отправить ему это сообщение:'
    : 'Please open our support bot and send it this message:';
  body.appendChild(instruction);
  const messageBox = document.createElement('div');
  messageBox.className = 'card';
  messageBox.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;padding:14px;';
  messageBox.textContent = requestMessage;
  body.appendChild(messageBox);
  const copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.className = 'btn btn--secondary btn--full';
  copyButton.textContent = lang === 'ru' ? 'Скопировать сообщение' : 'Copy message';
  copyButton.onclick = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(requestMessage);
      else {
        const field = document.createElement('textarea');
        field.value = requestMessage;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      copyButton.textContent = lang === 'ru' ? 'Скопировано' : 'Copied';
    } catch (_) { copyButton.textContent = lang === 'ru' ? 'Не удалось скопировать' : 'Copy failed'; }
  };
  body.appendChild(copyButton);
  openModal(buyAdUiText('Покупка кристаллов', 'Purchase crystals'), body, [
    {
      text: lang === 'ru' ? 'Перейти к боту' : 'Open support bot',
      class: 'btn btn--primary',
      onClick: () => {
        const url = 'https://t.me/Clickerstart_bot';
        if (tg?.openTelegramLink) tg.openTelegramLink(url);
        else window.open(url, '_blank', 'noopener');
      }
    },
    { text: lang === 'ru' ? 'Закрыть' : 'Close', class: 'btn btn--secondary' }
  ]);
}

/* ========== ADMIN FUNCTIONS ========== */
$('admin-check').onclick = async () => {
  if (!adminGuard('reviewAds')) return;
  const lang = localStorage.getItem(LS.lang) || 'ru';
  hideAllScreens();
  show($('screen-review-ads'));
  show($('admin-panel-check'));
  const list = $('admin-check-list');
  list.innerHTML = '';
  if (isGasDisabled()) {
    list.textContent = i18n[lang].gasDisabled || (lang === 'ru' ? 'Обращение к GAS отключено.' : 'GAS requests are disabled.');
    refreshBackButton();
    return;
  }
  showPreloader();
  try {
    const res = await fetch(`${GAS_SYS_URL}?action=getPendingAds`);
    const data = await res.json();
    data.forEach(ad => {
      const card = document.createElement('div');
      card.className = 'card ad-card';
      card.innerHTML = `
        <div class="ad-card__head">
          <div class="ad-card__name">${ad.name}</div>
          <div class="pill pill--pending">${i18n[lang].pendingStatus}</div>
        </div>
        <p>${i18n[lang].adTextLabel}: ${ad.text}</p>
        <p>${i18n[lang].videoLabel}: <a href="${ad.videoUrl}" target="_blank" rel="noopener">${i18n[lang].viewLinkLabel}</a></p>
        <p>${i18n[lang].platformLabel}: ${ad.platform}</p>
        <p>${i18n[lang].adNameLabel}: ${ad.name}</p>
        <p>${i18n[lang].commentsLabelShort}: ${ad.comments ? i18n[lang].enabled : i18n[lang].disabled}</p>
        <p>${i18n[lang].telegramID}: ${ad.userID}</p>
        <p>${i18n[lang].tokenLabel}: ${ad.token}</p>
        <p>${i18n[lang].footerLabel}: ${ad.footer}</p>
        <p>${i18n[lang].priorityLabel}: ${ad.priority}</p>
        <div class="row">
          <button class="btn btn--primary approve" data-i18n="approveBtn">Approve</button>
          <button class="btn btn--ghost reject" data-i18n="rejectBtn" style="background:red;">Reject</button>
        </div>
      `;
      card.querySelector('.approve').onclick = () => handleAdAction(ad.name, 'approve', ad.userID, '', false, ad.token);
      card.querySelector('.reject').onclick = () => handleAdAction(ad.name, 'reject', ad.userID, '', false, ad.token);
      
      list.appendChild(card);
    });
    applyLang(lang);
  } catch (e) {
    console.warn('Failed to fetch pending ads:', e);
  } finally {
    hidePreloader();
  }
};

const reviewBackButton = $('back-from-review-ads');
if (reviewBackButton) reviewBackButton.onclick = () => {
  hideAllScreens();
  hide($('admin-panel-check'));
  show($('screen-admin'));
};

async function handleAdAction(adName, action, userID = null, rejectionReason = '', confirmed = false, userToken = '') {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (action === 'reject' && !confirmed) {
    const admin = getCurrentAdmin();
    const body = document.createElement('div'); body.style.display = 'grid'; body.style.gap = '10px';
    const label = document.createElement('label'); label.textContent = buyAdUiText('Причина отказа', 'Rejection reason'); body.appendChild(label);
    const input = document.createElement('textarea'); input.rows = 3; input.placeholder = buyAdUiText('Укажите причину отказа', 'Enter rejection reason'); input.style.width = '100%'; body.appendChild(input);
    openModal(buyAdUiText('Отклонить рекламу', 'Reject ad'), body, [
      { text: buyAdUiText('Отклонить', 'Reject'), onClick: () => { if (Number(admin?.admin_level) === 1 && !input.value.trim()) { openModal(buyAdUiText('Причина обязательна', 'Reason required'), i18n[lang].rejectionReasonRequired); return; } handleAdAction(adName, action, userID, input.value.trim(), true, userToken); } },
      { text: lang === 'ru' ? 'Отмена' : 'Cancel', class: 'btn btn--ghost' }
    ]);
    return;
  }
  if (!adminGuard('reviewAds')) return;
  if (isGasDisabled()) { openModal(i18n[lang].gasDisabled || 'GAS отключён', ''); return; }
  showPreloader();
  try {
    let url = `${GAS_SYS_URL}?action=${action}&adName=${encodeURIComponent(adName)}`;
    if (action === 'reject' || action === 'banUser') url += `&userID=${encodeURIComponent(userID || '')}`;
    if (action === 'reject') {
      const admin = getCurrentAdmin();
      const encodedReason = encodeURIComponent(rejectionReason || '');
      // Передаём совместимые имена параметра, чтобы серверные версии GAS могли сохранить причину.
      url += `&reason=${encodedReason}&rejectionReason=${encodedReason}&rejectReason=${encodedReason}&adminName=${encodeURIComponent(getAdminDisplayName(admin, 'rejection'))}&adminLevel=${encodeURIComponent(admin?.admin_level || '')}`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to process ad');
    if (window.BuyAdWarnings?.recordAdminAction) {
      const auditAction = action === 'approve' ? 'ad_approved' : action === 'reject' ? 'ad_rejected' : 'ad_reviewed';
      window.BuyAdWarnings.recordAdminAction(auditAction, {
        targetToken: userToken || '',
        targetTelegramId: userID || '',
        adId: adName,
        decision: action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : action,
        reason: action === 'reject' ? (rejectionReason || 'Не указана') : ''
      });
    }
    let rejectionSaveWarning = '';
    if (action === 'reject') {
      recordAdminAction('rejectAd');
      try {
        await saveRejectionReasonToGitHub(userID, adName, rejectionReason, getAdminDisplayName(getCurrentAdmin(), 'rejection'));
      } catch (saveError) {
        console.warn('Rejection was processed but reason was not saved to GitHub:', saveError);
        rejectionSaveWarning = lang === 'ru'
          ? ' Реклама отклонена, но причину не удалось сохранить в GitHub. Проверьте подключение и попробуйте ещё раз.'
          : ' The ad was rejected, but the reason could not be saved to GitHub. Check the connection and try again.';
      }
    }
    openModal(i18n[lang].doneTitle, i18n[lang].actionPerformed + rejectionSaveWarning);
    $('admin-check').click();
  } catch (e) { openModal(i18n[lang].failedToPerform, ''); }
  finally { hidePreloader(); }
}

$('admin-restricted').onclick = async () => {
  if (!adminGuard('viewRestricted')) return;
  const lang = localStorage.getItem(LS.lang) || 'ru';
  hideAllScreens();
  show($('screen-restricted-users'));
  if (isGasDisabled()) {
    const list = $('admin-restricted-list');
    list.innerHTML = '';
    openModal(buyAdUiText('GAS отключён', 'GAS disabled'), '');
    return;
  }
  showPreloader();
  const list = $('admin-restricted-list');
  list.innerHTML = '';
  try {
    const res = await fetch(`${GAS_SYS_URL}?action=getBannedUsers`);
    const data = await res.json();
    data.forEach(u => {
      const item = document.createElement('div');
      item.className = 'note';
      item.innerHTML = `
        ID: ${u.id}<br>
        Token: ${u.token}<br>
        Type: ${u.type}<br>
        End: ${u.end_time || 'Permanent'}<br>
        <button class="btn btn--primary unban">Unban</button>
      `;
      item.querySelector('.unban').onclick = () => handleUnban(u.id, u.token || '');
      list.appendChild(item);
    });
  } catch (e) {
    console.warn('Failed to fetch banned users:', e);
  } finally {
    hidePreloader();
  }
};

async function handleUnban(userID, userToken = '') {
  const lang = localStorage.getItem(LS.lang) || 'ru';
  if (!adminGuard('unbanToken', userToken)) return;
  if (isGasDisabled()) {
    openModal(i18n[lang].gasDisabled || 'GAS отключён', '');
    return;
  }
  showPreloader();
  try {
    const response = await fetch(`${GAS_SYS_URL}?action=unbanUser&userID=${userID}`);
    if (!response.ok) throw new Error('Failed to unban user');
    recordAdminAction((ADMINS || []).some(admin => admin.admin_token === userToken) ? 'unbanAdmin' : 'unbanToken');
    window.BuyAdWarnings?.recordPunishmentRemoved('account_ban', userToken || userID);
    openModal(i18n[lang].doneTitle, i18n[lang].banRemoved);
    $('admin-restricted').click();
  } catch (e) {
    openModal(i18n[lang].failedToUnban, '');
  } finally {
    hidePreloader();
  }
}

async function updateVariable(action, value, quiet = false) {
    const privateListByAction = {
      BanForever: 'BanForever',
      UnBanForever: 'BanForever',
      BlockCreateAds: 'BlockCreateAds',
      UnBlockCreateAds: 'BlockCreateAds',
      BlockedUsersTelegramID: 'BlockedUsersTelegramID',
      UnBlockedUsersTelegramID: 'BlockedUsersTelegramID',
      BlockedUsersIPadresses: 'BlockedUsersIPadresses',
      UnBlockedUsersIPadresses: 'BlockedUsersIPadresses'
    };
    const privateList = privateListByAction[action];
    if (privateList) {
      const isAdd = ['BanForever', 'BlockCreateAds', 'BlockedUsersTelegramID', 'BlockedUsersIPadresses'].includes(action);
      const entries = Array.isArray(value) ? value : [value];
      for (const item of entries) {
        const entry = item && typeof item === 'object' ? item : { value: String(item || '').trim() };
        const result = await window.BuyAdPrivateData.call(isAdd ? 'updatePunishment' : 'removePunishment', {
          list: privateList,
          entry,
          value: entry.value || entry.token || entry.ip || entry.telegramId || ''
        });
        if (!result || result.ok !== true) throw new Error(result?.error || 'Приватный сервер отклонил изменение.');
      }
      await loadAdmin2Config();
      if (window.BuyAdWarnings) {
        window.BuyAdWarnings.recordAdminAction(isAdd ? 'punishment_added' : 'punishment_removed', {
          list: privateList,
          count: entries.length
        });
      }
      alert(buyAdUiText(`${privateList} успешно изменён(а) на приватном сервере`, `${privateList} successfully updated on the private server`));
      return { ok: true, list: privateList };
    }

    const response2 = await fetch(
        "https://script.google.com/macros/s/AKfycbzTDNI5q2qAUWHoXsm5KJWlnrv0ivvK5LI6Gbevp9A-u31L48D0wZbWuDnD-X52vo-MOA/exec"
    );

    if (!response2.ok) {
        throw new Error("Ошибка получения токена");
    }

    const data = await response2.json();

    const token = data.token;

    const url =
        "https://api.github.com/repos/hello23445/buyAd/contents/admin2.js";

    // =====================================================
    // ПОЛУЧАЕМ ФАЙЛ
    // =====================================================

    const response = await fetch(url, {
        headers: {
            "Accept": "application/vnd.github+json",
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));

        throw new Error(
            `Ошибка получения файла: ${response.status} — ${error.message || ""}`
        );
    }

    const file = await response.json();

    // =====================================================
    // ДЕКОДИРУЕМ ФАЙЛ
    // =====================================================

    const content = decodeURIComponent(
        escape(
            atob(file.content.replace(/\n/g, ""))
        )
    );

    let variableName;
    let newValue;

    // =====================================================
    // ОПРЕДЕЛЯЕМ ПЕРЕМЕННУЮ
    // =====================================================

    switch (action) {

        // -------------------------
        // BAN FOREVER
        // -------------------------

        case "BanForever":
            variableName = "BanForever";
            newValue = value;
            break;

        case "UnBanForever":
            variableName = "BanForever";
            newValue = value;
            break;


        // -------------------------
        // BLOCK CREATE ADS
        // -------------------------

        case "BlockCreateAds":
            variableName = "BlockCreateAds";
            newValue = value;
            break;

        case "UnBlockCreateAds":
            variableName = "BlockCreateAds";
            newValue = value;
            break;


        // -------------------------
        // CLOSE APP
        // -------------------------

        case "CloseApp":
            variableName = "CloseApp";
            newValue = value;
            break;

        case "UnCloseApp":
            variableName = "CloseApp";
            newValue = value;
            break;


        // -------------------------
        // GAS
        // -------------------------

        case "GASESES":
            variableName = "GASESES";
            newValue = value;
            break;

        case "UnGASESES":
            variableName = "GASESES";
            newValue = value;
            break;


        // -------------------------
        // PURCHASES
        // -------------------------

        case "Purchases2":
            variableName = "Purchases2";
            newValue = value;
            break;

        case "UnPurchases2":
            variableName = "Purchases2";
            newValue = value;
            break;


        // -------------------------
        // CREATE ADS
        // -------------------------

        case "disableCreateAds2":
            variableName = "disableCreateAds2";
            newValue = value;
            break;

        case "UndisableCreateAds2":
            variableName = "disableCreateAds2";
            newValue = value;
            break;


        // -------------------------
        // EDIT ADS
        // -------------------------

        case "disableEditingAds":
            variableName = "disableEditingAds";
            newValue = value;
            break;

        case "UndisableEditingAds":
            variableName = "disableEditingAds";
            newValue = value;
            break;


        // -------------------------
        // TELEGRAM ID
        // -------------------------

        case "BlockedUsersTelegramID":
            variableName = "BlockedUsersTelegramID";
            newValue = value;
            break;

        case "UnBlockedUsersTelegramID":
            variableName = "BlockedUsersTelegramID";
            newValue = value;
            break;


        // -------------------------
        // IP ADDRESS
        // -------------------------

        case "BlockedUsersIPadresses":
            variableName = "BlockedUsersIPadresses";
            newValue = value;
            break;

        case "UnBlockedUsersIPadresses":
            variableName = "BlockedUsersIPadresses";
            newValue = value;
            break;


        default:
            throw new Error(
                `Неизвестное действие: ${action}`
            );
    }

    let newContent;

    // =====================================================
    // ПРОВЕРЯЕМ, ЯВЛЯЕТСЯ ЛИ ПЕРЕМЕННАЯ МАССИВОМ
    // =====================================================

    const isArrayVariable =
        variableName === "BanForever" ||
        variableName === "BlockCreateAds" ||
        variableName === "BlockedUsersTelegramID" ||
        variableName === "BlockedUsersIPadresses";

    // =====================================================
    // МАССИВЫ
    // =====================================================

    if (isArrayVariable) {

        const regex = new RegExp(
            '(^\\s*(?:export\\s+)?(?:let|const|var)\\s+' + variableName + '\\s*=\\s*)(\\[[\\s\\S]*?\\])(\\s*;)',
            'm'
        );

        const match = content.match(regex);

        if (!match) {
            throw new Error(
                `Массив ${variableName} не найден`
            );
        }

        let oldArray;

        try {
            oldArray = JSON.parse(match[2]);
        } catch {
            throw new Error(
                `Не удалось прочитать массив ${variableName}: ${match[2]}`
            );
        }

        if (!Array.isArray(oldArray)) {
            throw new Error(
                `${variableName} не является массивом`
            );
        }

        oldArray = oldArray.filter(item => item !== "");
        const isPunishmentArray = ["BanForever", "BlockCreateAds", "BlockedUsersTelegramID", "BlockedUsersIPadresses"].includes(variableName);
        const entryValue = item => item && typeof item === "object" ? String(item.value || item.token || item.ip || item.telegramId || "").trim() : String(item || "").trim();
        if (isPunishmentArray || variableName === "BlockCreateAds") oldArray = oldArray.map(item => typeof item === "string" ? { value: item, reason: "" } : item);

        // =================================================
        // ДОБАВЛЕНИЕ
        // =================================================

        const isAddAction =
            action === "BanForever" ||
            action === "BlockCreateAds" ||
            action === "BlockedUsersTelegramID" ||
            action === "BlockedUsersIPadresses";

        if (isAddAction) {

            const valuesToAdd =
                Array.isArray(value)
                    ? value
                    : [value];

            for (const item of valuesToAdd) {
                if (isPunishmentArray) {
                    const normalized = item && typeof item === "object" ? { ...(item.type ? { type: String(item.type) } : {}), value: String(item.value || item.token || item.ip || item.telegramId || "").trim(), reason: String(item.reason || "").trim(), adminName: String(item.adminName || "").trim(), ...(item.expiresAt ? { expiresAt: String(item.expiresAt) } : {}), ...(item.durationDays != null ? { durationDays: item.durationDays } : {}), ...(item.adminNameHidden != null ? { adminNameHidden: Boolean(item.adminNameHidden) } : {}), ...(item.issuedAt ? { issuedAt: String(item.issuedAt) } : {}) } : { value: String(item || "").trim(), reason: "", adminName: "" };
                    if (!normalized.value) continue;
                    const idx = oldArray.findIndex(entry => entryValue(entry) === normalized.value && (variableName !== "BlockCreateAds" || (String(entry?.type || inferCreateRestrictionType(entry)) === String(normalized.type || inferCreateRestrictionType(normalized)))));
                    if (idx >= 0) oldArray[idx] = normalized; else oldArray.push(normalized);
                } else if (item !== "" && !oldArray.includes(item)) oldArray.push(item);
            }
        }

        // =================================================
        // УДАЛЕНИЕ
        // =================================================

        const isRemoveAction =
            action === "UnBanForever" ||
            action === "UnBlockCreateAds" ||
            action === "UnBlockedUsersTelegramID" ||
            action === "UnBlockedUsersIPadresses";

        if (isRemoveAction) {

            const valuesToRemove =
                Array.isArray(value)
                    ? value
                    : [value];

            const normalizedValues = valuesToRemove.map(item => item && typeof item === "object" ? { value: entryValue(item), type: item.type ? String(item.type) : '' } : { value: String(item || '').trim(), type: '' });
            oldArray = oldArray.filter(item => !normalizedValues.some(target => target.value === entryValue(item) && (variableName !== "BlockCreateAds" || !target.type || String(item?.type || inferCreateRestrictionType(item)) === target.type)));
        }

        // Если массив пустой — оставляем [""]
        if (oldArray.length === 0) oldArray = isPunishmentArray ? [] : [""];

        const newArrayText =
            JSON.stringify(oldArray);

        newContent = content.replace(
            regex,
            `$1${newArrayText}$3`
        );
    }

    // =====================================================
    // ОБЫЧНЫЕ ПЕРЕМЕННЫЕ
    // =====================================================

    else {

        const regex = new RegExp(
            '(^\\s*(?:export\\s+)?(?:let|const|var)\\s+' + variableName + '\\s*=\\s*)([^;]+)(\\s*;)',
            'm'
        );

        const match = content.match(regex);

        if (!match) {
            throw new Error(
                `Переменная ${variableName} не найдена`
            );
        }

        newContent = content.replace(
            regex,
            `$1${JSON.stringify(newValue)}$3`
        );
    }

    // =====================================================
    // ПРОВЕРКА
    // =====================================================

    if (newContent === content) {
        throw new Error(
            `Содержимое ${variableName} не изменилось`
        );
    }

    // =====================================================
    // КОДИРУЕМ В BASE64
    // =====================================================

    const encodedContent = btoa(
        unescape(
            encodeURIComponent(newContent)
        )
    );

    // =====================================================
    // ОБНОВЛЯЕМ GITHUB
    // =====================================================

    const updateResponse = await fetch(url, {
        method: "PUT",

        headers: {
            "Accept": "application/vnd.github+json",
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: `${action}: ${variableName}`,
            content: encodedContent,
            sha: file.sha
        })
    });

    const result =
        await updateResponse.json();

    if (!updateResponse.ok) {
        throw new Error(
            result.message ||
            `Ошибка GitHub: ${updateResponse.status}`
        );
    }

    if (window.BuyAdWarnings && !['BanForever', 'UnBanForever', 'BlockCreateAds', 'UnBlockCreateAds', 'BlockedUsersTelegramID', 'UnBlockedUsersTelegramID', 'BlockedUsersIPadresses', 'UnBlockedUsersIPadresses'].includes(action)) {
        window.BuyAdWarnings.recordAdminAction('system_setting_changed', {
            setting: variableName,
            operation: action,
            value: String(newValue)
        });
    }

    if (!quiet) alert(
        `${variableName} успешно изменена`
    );

    return result;
}

function openAdminPunishmentModal(title, onSubmit, placeholder = buyAdUiText('Введите токен пользователя', 'Enter user token'), punishmentType = 'account') {
  const body=document.createElement('div');body.style.display='grid';body.style.gap='0.75rem';
  title = buyAdUiTranslate(title);
  const label=document.createElement('label');label.textContent=buyAdUiTranslate(title);label.style.fontWeight='600';body.appendChild(label);
  const input=document.createElement('input');input.type='text';input.placeholder=buyAdUiTranslate(placeholder);input.className='admin-modal-control';body.appendChild(input);
  const lang=localStorage.getItem(LS.lang)||'ru',admin=getCurrentAdmin();
  const reasonLabel=document.createElement('label');reasonLabel.textContent=buyAdUiTranslate('Причина блокировки'+(Number(admin?.admin_level)===1?' (обязательно)':' (необязательно)'));reasonLabel.style.fontWeight='600';body.appendChild(reasonLabel);
  const reason=document.createElement('textarea');reason.placeholder=buyAdUiTranslate('Введите причину блокировки');reason.rows=3;reason.className='admin-modal-control';reason.style.resize='vertical';body.appendChild(reason);
  const dl=document.createElement('label');dl.textContent=buyAdUiTranslate('Срок блокировки');dl.style.fontWeight='600';body.appendChild(dl);
  const duration=document.createElement('select');duration.className='admin-modal-control';
  (punishmentType==='ads'?[1,2,4,5,10,15,30,40,50,60]:[1,2,5,10,15,30,40,50,60]).forEach(days=>{const o=document.createElement('option');o.value=String(days);o.textContent=lang==='ru'?days+' '+(days===1?'день':[2,3,4].includes(days)?'дня':'дней'):days+(days===1?' day':' days');duration.appendChild(o)});
  const custom=document.createElement('option');custom.value='custom';custom.textContent=buyAdUiText('Указать вручную (1–60 дней)','Custom (1–60 days)');duration.appendChild(custom);
  const forever=document.createElement('option');forever.value='forever';forever.textContent=buyAdUiText('Навсегда (админ 3-го уровня и выше)','Permanent (level 3+ administrator)');forever.disabled=Number(admin?.admin_level)<3;duration.appendChild(forever);body.appendChild(duration);
  const customDays=document.createElement('input');customDays.type='number';customDays.min='1';customDays.max='60';customDays.step='1';customDays.placeholder=buyAdUiText('Количество дней (1–60)','Number of days (1–60)');customDays.className='admin-modal-control';customDays.style.display='none';body.appendChild(customDays);
  duration.addEventListener('change',()=>{customDays.style.display=duration.value==='custom'?'':'none'});
  if(Number(admin?.admin_level)===5&&adminHasPermission('hideNameOnBan')){const wrap=document.createElement('label');wrap.style.display='flex';wrap.style.gap='0.5rem';wrap.style.alignItems='center';const cb=document.createElement('input');cb.type='checkbox';cb.checked=localStorage.getItem('hideAdminNameOnBan')==='true';cb.addEventListener('change',()=>localStorage.setItem('hideAdminNameOnBan',cb.checked?'true':'false'));wrap.appendChild(cb);wrap.appendChild(document.createTextNode(buyAdUiTranslate('Скрывать моё имя при блокировке')));body.appendChild(wrap)}
  openModal(title,body,[
    {text:lang==='ru'?'Отправить':'Submit',onClick:()=>{
      if(Number(admin?.admin_level)===1&&!reason.value.trim()){openModal(buyAdUiText('Причина обязательна','Reason required'),buyAdUiText('Укажите причину блокировки.','Please enter a reason for the block.'));return}
      let durationDays=null;
      if(duration.value==='forever'){if(Number(admin?.admin_level)<3){openModal(buyAdUiText('Недостаточно прав','Insufficient permissions'),buyAdUiText('Бессрочную блокировку могут выдавать только администраторы 3-го уровня и выше.','Only level 3+ administrators can issue permanent bans.'));return}}
      else if(duration.value==='custom'){durationDays=Number(customDays.value);if(!Number.isInteger(durationDays)||durationDays<1||durationDays>60){openModal(buyAdUiText('Неверный срок','Invalid duration'),buyAdUiText('Укажите целое число дней от 1 до 60.','Enter a whole number from 1 to 60 days.'));return}}
      else durationDays=Number(duration.value);
      if(onSubmit)onSubmit(input.value.trim(),reason.value.trim(),durationDays);
    }},
    {text:lang==='ru'?'Отмена':'Cancel',class:'btn btn--ghost'}
  ]);
}

function openAdminTokenModal(title, onSubmit, placeholder = buyAdUiText('Введите токен пользователя', 'Enter user token')) {
  const body = document.createElement('div');
  body.className = 'admin-punishment-form';
  body.style.display = 'grid';
  body.style.gap = '0.75rem';

  const label = document.createElement('label');
  label.textContent = buyAdUiTranslate(title);
  label.style.fontWeight = '600';
  body.appendChild(label);

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = buyAdUiTranslate(placeholder);
  input.className = 'admin-modal-control';
  body.appendChild(input);

  openModal(title, body, [
    {
      text: 'Отправить',
      onClick: () => {
        if (onSubmit) onSubmit(input.value.trim());
      }
    },
    {
      text: 'Отмена',
      class: 'btn btn--ghost'
    }
  ]);
}

$('admin-block-user').onclick = () => {
  openAdminPunishmentModal('Заблокировать пользователя по токену', async (token, reason, durationDays) => {
    if (!token) {
      alert(buyAdUiText('Введите токен пользователя','Enter user token'));
      return;
    }
    try {
      showPreloader();
      if (!adminGuard('banToken', token)) return;
      const expiresAt = durationDays == null ? '' : new Date(Date.now() + durationDays * 86400000).toISOString();
      await updateVariable('BanForever', { value: token, reason, adminName: getAdminDisplayName(), issuedByTelegramId: String(getCurrentAdmin()?.telegram_id || window.Telegram?.WebApp?.initDataUnsafe?.user?.id || ''), adminNameHidden: localStorage.getItem('hideAdminNameOnBan') === 'true', durationDays, issuedAt: new Date().toISOString(), expiresAt: expiresAt || null });
      recordAdminAction((ADMINS || []).some(admin => admin.admin_token === token) ? 'banAdmin' : 'banToken');
      window.BuyAdWarnings?.recordPunishmentIssued('account_ban', token, reason, durationDays, expiresAt);
    } catch (e) {
      alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
    } finally {
      hidePreloader();
    }
  });
};

$('admin-unblock-user').onclick = () => {
  openAdminTokenModal('Разблокировать пользователя по токену', async token => {
    if (!token) {
      alert(buyAdUiText('Введите токен пользователя','Enter user token'));
      return;
    }
    try {
      showPreloader();
      if (!adminGuard('unbanToken', token)) return;
      await updateVariable('UnBanForever', token);
      recordAdminAction((ADMINS || []).some(admin => admin.admin_token === token) ? 'unbanAdmin' : 'unbanToken');
      window.BuyAdWarnings?.recordPunishmentRemoved('account_ban', token);
    } catch (e) {
      alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
    } finally {
      hidePreloader();
    }
  });
};


function createAdsRestrictionTargetFields(actionLabel) {
  const body = document.createElement('div');
  body.style.display = 'grid';
  body.style.gap = '.65rem';

  const typeLabel = document.createElement('label');
  typeLabel.textContent = buyAdUiText('Тип идентификатора','Identifier type');
  typeLabel.style.fontWeight = '600';
  const type = document.createElement('select');
  type.className = 'admin-modal-control';
  [
    ['', buyAdUiText('Выберите тип идентификатора','Select identifier type')],
    ['token', buyAdUiText('По токену','By token')],
    ['telegramId', buyAdUiText('По Telegram ID','By Telegram ID')],
    ['ip', buyAdUiText('По IP-адресу','By IP address')]
  ].forEach(([value, text]) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    type.appendChild(option);
  });

  const valueLabel = document.createElement('label');
  valueLabel.textContent = buyAdUiText('Идентификатор пользователя','User identifier');
  valueLabel.style.fontWeight = '600';
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = buyAdUiText('Сначала выберите тип идентификатора','Select identifier type first');
  input.className = 'admin-modal-control';
  input.disabled = true;
  type.addEventListener('change', () => {
    input.disabled = !type.value;
    input.value = '';
    input.placeholder = type.value === 'token' ? buyAdUiText('Введите токен пользователя','Enter user token')
      : type.value === 'telegramId' ? buyAdUiText('Введите Telegram ID','Enter Telegram ID')
      : type.value === 'ip' ? buyAdUiText('Введите IPv4 или IPv6','Enter IPv4 or IPv6') : buyAdUiText('Сначала выберите тип идентификатора','Select identifier type first');
    input.inputMode = type.value === 'telegramId' ? 'numeric' : 'text';
  });

  body.append(typeLabel, type, valueLabel, input);
  return { body, type, input };
}

function validateCreateAdsRestrictionTarget(type, value) {
  if (!type) return buyAdUiText('Выберите тип идентификатора.','Select identifier type.');
  if (!value) return buyAdUiText('Введите идентификатор пользователя.','Enter user identifier.');
  if (type === 'telegramId' && !/^\d+$/.test(value)) return buyAdUiText('Telegram ID должен содержать только цифры.','Telegram ID must contain digits only.');
  if (type === 'ip' && !isIpAddressValue(value)) return buyAdUiText('Введите корректный IPv4 или IPv6 адрес.','Enter a valid IPv4 or IPv6 address.');
  return '';
}

$('admin-ban-create-edit').onclick = () => {
  const fields = createAdsRestrictionTargetFields('block');
  const { body, type, input } = fields;
  const reasonLabel = document.createElement('label');
  reasonLabel.textContent = buyAdUiText('Причина блокировки','Block reason');
  reasonLabel.style.fontWeight = '600';
  const reason = document.createElement('textarea');
  reason.rows = 3;
  reason.placeholder = buyAdUiText('Укажите причину блокировки','Enter block reason');
  reason.className = 'admin-modal-control';
  const durationLabel = document.createElement('label');
  durationLabel.textContent = buyAdUiText('Срок блокировки','Ban duration');
  durationLabel.style.fontWeight = '600';
  const duration = document.createElement('select');
  duration.className = 'admin-modal-control';
  [1,2,4,5,10,15,30,40,50,60].forEach(days => {
    const option = document.createElement('option');
    option.value = String(days);
    option.textContent = lang === 'ru' ? days + ' ' + (days === 1 ? 'день' : [2,3,4].includes(days) ? 'дня' : 'дней') : days + (days === 1 ? ' day' : ' days');
    duration.appendChild(option);
  });
  const custom = document.createElement('option');
  custom.value = 'custom';
  custom.textContent = buyAdUiText('Указать вручную','Custom');
  duration.appendChild(custom);
  const forever = document.createElement('option');
  forever.value = 'forever';
  forever.textContent = buyAdUiText('Навсегда (админ 3-го уровня и выше)','Permanent (level 3+ administrator)');
  forever.disabled = Number(getCurrentAdmin()?.admin_level) < 3;
  duration.appendChild(forever);

  const customDurationWrap = document.createElement('div');
  customDurationWrap.style.display = 'none';
  customDurationWrap.style.gap = '.4rem';
  const customDurationLabel = document.createElement('label');
  customDurationLabel.textContent = buyAdUiText('Укажите срок в днях','Specify duration in days');
  customDurationLabel.style.fontWeight = '600';
  const customDuration = document.createElement('input');
  customDuration.type = 'number';
  customDuration.min = '1';
  customDuration.step = '1';
  customDuration.placeholder = buyAdUiText('Количество дней','Number of days');
  customDuration.className = 'admin-modal-control';
  customDurationWrap.append(customDurationLabel, customDuration);
  duration.addEventListener('change', () => {
    customDurationWrap.style.display = duration.value === 'custom' ? 'grid' : 'none';
    if (duration.value !== 'custom') customDuration.value = '';
  });

  let hideName = null;
  if (Number(getCurrentAdmin()?.admin_level) >= 5) {
    const hideNameLabel = document.createElement('label');
    hideNameLabel.style.display = 'flex';
    hideNameLabel.style.alignItems = 'center';
    hideNameLabel.style.gap = '.55rem';
    const hideNameInput = document.createElement('input');
    hideNameInput.type = 'checkbox';
    hideNameInput.checked = false;
    const hideNameText = document.createElement('span');
    hideNameText.textContent = buyAdUiText('Скрыть моё имя при блокировке','Hide my name when blocking');
    hideNameLabel.append(hideNameInput, hideNameText);
    hideName = hideNameInput;
    body.append(reasonLabel, reason, durationLabel, duration, customDurationWrap, hideNameLabel);
  } else {
    body.append(reasonLabel, reason, durationLabel, duration, customDurationWrap);
  }

  openModal(buyAdUiText('Заблокировать пользователю возможность создавать и редактировать рекламу','Block user from creating and editing ads'), body, [
    { text: 'Заблокировать', onClick: async () => {
      const value = input.value.trim();
      const validationError = validateCreateAdsRestrictionTarget(type.value, value);
      if (validationError) {
        openModal(buyAdUiText('Проверьте данные','Check details'), validationError);
        return;
      }
      if (!adminGuard('restrictAds', value)) return;
      let durationDays;
      if (duration.value === 'forever') {
        durationDays = null;
      } else if (duration.value === 'custom') {
        durationDays = Number(customDuration.value);
        if (!Number.isInteger(durationDays) || durationDays < 1) {
          openModal(buyAdUiText('Некорректный срок','Invalid duration'), buyAdUiText('Укажите целое количество дней — не менее 1.','Enter a whole number of days, at least 1.'));
          return;
        }
      } else {
        durationDays = Number(duration.value);
      }
      const expiresAt = durationDays == null ? '' : new Date(Date.now() + durationDays * 86400000).toISOString();
      const isNameHidden = !!hideName?.checked;
      const entry = {
        type: type.value,
        value,
        reason: reason.value.trim(),
        adminName: isNameHidden ? '' : getAdminDisplayName(),
        issuedByTelegramId: String(getCurrentAdmin()?.telegram_id || window.Telegram?.WebApp?.initDataUnsafe?.user?.id || ''),
        adminNameHidden: isNameHidden,
        durationDays,
        issuedAt: new Date().toISOString(),
        expiresAt: expiresAt || null
      };
      try {
        showPreloader();
        const current = runtimeArray('BlockCreateAds', []).filter(item =>
          !(inferCreateRestrictionType(item) === entry.type && punishmentEntryValue(item) === value)
        );
        await updateVariable('BlockCreateAds', [...current, entry]);
        recordAdminAction((ADMINS || []).some(admin =>
          [admin.admin_token, admin.adminToken, admin.token, admin.telegram_id, admin.telegramId,
           admin.admin_telegram_id, admin.adminTelegramId, admin.user_id, admin.userId]
            .filter(Boolean).map(String).includes(String(value))) ? 'banAdmin' : 'restrictAds');
        window.BuyAdWarnings?.recordPunishmentIssued('ads_restriction', value, entry.reason, durationDays, expiresAt);
      } catch (error) {
        alert(error.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
      } finally {
        hidePreloader();
      }
    }},
    { text: 'Отмена', class: 'btn btn--ghost' }
  ]);
};

$('admin-unban-create-edit').onclick = () => {
  const { body, type, input } = createAdsRestrictionTargetFields('unblock');
  openModal(buyAdUiText('Разблокировать пользователю возможность создавать и редактировать рекламу','Unblock user from creating and editing ads'), body, [
    { text: 'Разблокировать', onClick: async () => {
      const value = input.value.trim();
      const validationError = validateCreateAdsRestrictionTarget(type.value, value);
      if (validationError) {
        openModal(buyAdUiText('Проверьте данные','Check details'), validationError);
        return;
      }
      try {
        if (!adminGuard('unrestrictAds', value)) return;
        showPreloader();
        await updateVariable('UnBlockCreateAds', [{ type: type.value, value }]);
        recordAdminAction((ADMINS || []).some(admin =>
          [admin.admin_token, admin.adminToken, admin.token, admin.telegram_id, admin.telegramId,
           admin.admin_telegram_id, admin.adminTelegramId, admin.user_id, admin.userId]
            .filter(Boolean).map(String).includes(String(value))) ? 'unbanAdmin' : 'restrictAds');
        if (type.value === 'ip') {
          window.BuyAdWarnings?.recordAdminAction('punishment_removed', { targetIp: value, punishment: 'ads_restriction' });
        } else {
          window.BuyAdWarnings?.recordPunishmentRemoved('ads_restriction', value);
        }
      } catch (error) {
        alert(error.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
      } finally {
        hidePreloader();
      }
    }},
    { text: 'Отмена', class: 'btn btn--ghost' }
  ]);
};

$('admin-ban-ip').onclick = () => {
  openAdminPunishmentModal('Забанить пользователя по его IP-адресу', async (ip, reason, durationDays) => {
    if (!ip) {
      alert(buyAdUiText('Введите IP-адрес пользователя','Enter user IP address'));
      return;
    }
    try {
      showPreloader();
      if (!adminGuard('banIp', ip)) return;
      const expiresAt = durationDays == null ? '' : new Date(Date.now() + durationDays * 86400000).toISOString();
      await updateVariable('BlockedUsersIPadresses', { value: ip, reason, adminName: getAdminDisplayName(), issuedByTelegramId: String(getCurrentAdmin()?.telegram_id || window.Telegram?.WebApp?.initDataUnsafe?.user?.id || ''), adminNameHidden: localStorage.getItem('hideAdminNameOnBan') === 'true', durationDays, issuedAt: new Date().toISOString(), expiresAt: expiresAt || null });
      recordAdminAction('banIp');
      window.BuyAdWarnings?.recordAdminAction('ip_banned', { targetIp: ip, reason: reason || 'Не указана', durationDays, expiresAt });
    } catch (e) {
      alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
    } finally {
      hidePreloader();
    }
  }, 'Введите IP-адрес пользователя');
};

async function loadAdminOwnIp() {
  const value = $('admin-own-ip-value');
  const copy = $('admin-own-ip-copy');
  if (!value || !adminHasPermission('viewOwnIp')) return;
  value.textContent = buyAdUiText('Определение IP…','Detecting IP…');
  if (copy) copy.disabled = true;
  try {
    const ip = await getClientIp();
    if (!ip) throw new Error('Не удалось определить IP-адрес.');
    value.textContent = ip;
    if (copy) {
      copy.disabled = false;
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(ip);
        } catch (_) {
          const temp = document.createElement('textarea');
          temp.value = ip;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          const copied = document.execCommand('copy');
          temp.remove();
          if (!copied) throw new Error('copy failed');
        }
        const span = copy.querySelector('span');
        if (span) {
          const oldText = span.textContent;
          span.textContent = buyAdUiText('Скопировано','Copied');
          setTimeout(() => { span.textContent = oldText; }, 1800);
        }
      };
    }
  } catch (error) {
    value.textContent = error.message || buyAdUiText('Не удалось определить IP-адрес.','Could not detect IP address.');
  }
}
$('admin-unban-ip').onclick = () => {
  openAdminTokenModal('Разбанить пользователя по его IP-адресу', async ip => {
    if (!ip) {
      alert(buyAdUiText('Введите IP-адрес пользователя','Enter user IP address'));
      return;
    }
    try {
      showPreloader();
      if (!adminGuard('unbanIp', ip)) return;
      await updateVariable('UnBlockedUsersIPadresses', ip);
      recordAdminAction('banIp');
      window.BuyAdWarnings?.recordAdminAction('ip_unbanned', { targetIp: ip });
    } catch (e) {
      alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
    } finally {
      hidePreloader();
    }
  }, 'Введите IP-адрес пользователя');
};

$('admin-ban-telegram-id').onclick = () => {
  openAdminPunishmentModal('Забанить пользователя по его Telegram ID', async (telegramId, reason, durationDays) => {
    if (!telegramId) {
      alert(buyAdUiText('Введите Telegram ID пользователя','Enter user Telegram ID'));
      return;
    }
    try {
      showPreloader();
      if (!adminGuard('banTelegramId', telegramId)) return;
      const expiresAt = durationDays == null ? '' : new Date(Date.now() + durationDays * 86400000).toISOString();
      await updateVariable('BlockedUsersTelegramID', { value: telegramId, reason, adminName: getAdminDisplayName(), issuedByTelegramId: String(getCurrentAdmin()?.telegram_id || window.Telegram?.WebApp?.initDataUnsafe?.user?.id || ''), adminNameHidden: localStorage.getItem('hideAdminNameOnBan') === 'true', durationDays, issuedAt: new Date().toISOString(), expiresAt: expiresAt || null });
      recordAdminAction((ADMINS || []).some(admin => [admin.admin_token, admin.adminToken, admin.token, admin.telegram_id, admin.telegramId, admin.admin_telegram_id, admin.adminTelegramId, admin.user_id, admin.userId].filter(Boolean).map(String).includes(String(telegramId))) ? 'banAdmin' : 'banTelegramId');
      window.BuyAdWarnings?.recordPunishmentIssued('account_ban', telegramId, reason, durationDays, expiresAt);
    } catch (e) {
      alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
    } finally {
      hidePreloader();
    }
  }, 'Введите Telegram ID пользователя');
};

$('admin-unban-telegram-id').onclick = () => {
  openAdminTokenModal('Разбанить пользователя по его Telegram ID', async telegramId => {
    if (!telegramId) {
      alert(buyAdUiText('Введите Telegram ID пользователя','Enter user Telegram ID'));
      return;
    }
    try {
      showPreloader();
      if (!adminGuard('unbanTelegramId', telegramId)) return;
      await updateVariable('UnBlockedUsersTelegramID', telegramId);
      recordAdminAction((ADMINS || []).some(admin => [admin.telegram_id, admin.telegramId, admin.admin_telegram_id, admin.adminTelegramId, admin.user_id, admin.userId].filter(Boolean).map(String).includes(String(telegramId))) ? 'unbanAdmin' : 'banTelegramId');
      window.BuyAdWarnings?.recordPunishmentRemoved('account_ban', telegramId);
    } catch (e) {
      alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
    } finally {
      hidePreloader();
    }
  }, 'Введите Telegram ID пользователя');
};

$('admin-close-app').onclick = async () => {
  if (!adminGuard('globalCreateToggle')) return;
  if (!await confirmAdminMenuAction('Закрыть приложение?', 'Подтвердите закрытие приложения для всех пользователей.', 'Закрыть', true)) return;
  try {
    showPreloader();
    await updateVariable('CloseApp', 'closed');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-open-app').onclick = async () => {
  if (!adminGuard('globalCreateToggle')) return;
  if (!await confirmAdminMenuAction('Открыть приложение?', 'Подтвердите, что приложение снова станет доступно всем пользователям.', 'Открыть', false)) return;
  try {
    showPreloader();
    await updateVariable('UnCloseApp', 'not_closed');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-disable-gas').onclick = async () => {
  if (!await confirmAdminMenuAction('Отключить GAS?', 'Подтвердите отключение GAS для приложения.', 'Отключить', true)) return;
  try {
    showPreloader();
    await updateVariable('GASESES', 'no');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-enable-gas').onclick = async () => {
  if (!await confirmAdminMenuAction('Включить GAS?', 'Подтвердите повторное включение GAS.', 'Включить', false)) return;
  try {
    showPreloader();
    await updateVariable('UnGASESES', 'true');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-disable-payments').onclick = async () => {
  if (!await confirmAdminMenuAction('Отключить платежи?', 'Пользователи временно не смогут совершать платежи.', 'Отключить', true)) return;
  try {
    showPreloader();
    await updateVariable('Purchases2', 'no');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-enable-payments').onclick = async () => {
  if (!await confirmAdminMenuAction('Включить платежи?', 'Платежи снова станут доступны пользователям.', 'Включить', false)) return;
  try {
    showPreloader();
    await updateVariable('UnPurchases2', 'enabled');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-disable-create-all').onclick = async () => {
  if (!await confirmAdminMenuAction('Запретить создание рекламы?', 'Создание рекламы будет отключено для всех пользователей.', 'Запретить', true)) return;
  try {
    showPreloader();
    await updateVariable('disableCreateAds2', 'disabled');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-enable-create-all').onclick = async () => {
  if (!await confirmAdminMenuAction('Разрешить создание рекламы?', 'Пользователи снова смогут создавать рекламу.', 'Разрешить', false)) return;
  try {
    showPreloader();
    await updateVariable('UndisableCreateAds2', 'enabled');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-disable-edit-all').onclick = async () => {
  if (!await confirmAdminMenuAction('Запретить редактирование рекламы?', 'Редактирование рекламы будет отключено для всех пользователей.', 'Запретить', true)) return;
  try {
    showPreloader();
    await updateVariable('disableEditingAds', 'disabled');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

$('admin-enable-edit-all').onclick = async () => {
  if (!await confirmAdminMenuAction('Разрешить редактирование рекламы?', 'Пользователи снова смогут редактировать рекламу.', 'Разрешить', false)) return;
  try {
    showPreloader();
    await updateVariable('UndisableEditingAds', 'enabled');
  } catch (e) {
    alert(e.message || buyAdUiText('Ошибка при обновлении переменной','Error updating variable'));
  } finally {
    hidePreloader();
  }
};

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', async () => {
  // The startup flag is set in the HTML head, before any application scripts execute.
  window.__buyAdStartupInProgress = true;
  showPreloader();
  const startupWait = (promise, timeoutMs, fallback) => Promise.race([
    Promise.resolve().then(() => promise).catch(error => { console.warn('Startup task failed:', error); return fallback; }),
    new Promise(resolve => setTimeout(() => resolve(fallback), timeoutMs))
  ]);
  try {
  const settingsOpenButton = $('btn-open-settings');
  if (settingsOpenButton) settingsOpenButton.disabled = true;
  setTimeout(() => {
    const button = $('btn-open-settings');
    if (button) button.disabled = false;
  }, 7000);

  // Referral registration runs in the background. Keep it ordered before
  // initUser so a signed Telegram start parameter is processed before the
  // legacy Users row can be created.
  const referralBootstrapTask = typeof window.BuyAdReferralBootstrap === 'function'
    ? Promise.resolve()
        .then(() => window.BuyAdReferralBootstrap())
        .catch(error => {
          console.warn('Referral bootstrap failed:', error);
          return null;
        })
    : Promise.resolve(null);

  // Initialize the Users row only after referral start-parameter processing.
  // This chain is intentionally non-blocking for the app startup.
  referralBootstrapTask.then(async () => {
    if (isGasDisabled()) return; // Пропускаем GAS
    try {
      await fetch(`${GAS_SYS_URL}?action=initUser&userID=${getUserID()}&token=${USER_TOKEN}`);
    } catch (e) {
      console.warn('Failed to init user in Users sheet');
    }
  }).catch(error => console.warn('Failed to initialize user row:', error));
  const lang = localStorage.getItem(LS.lang);
  const theme = localStorage.getItem(LS.theme) || 'system';
  applyTheme(theme);

  // Run the IP check and the private admin configuration request in parallel.
  // The admin configuration remains part of the mandatory access gate below:
  // the main menu must not open before runtime restrictions are applied.
  const preflight = window.__buyAdPreflight;
  const preflightIsValid = !!preflight &&
    preflight.version === 1 &&
    Number(preflight.expiresAt || 0) > Date.now() &&
    String(preflight.token || '') === String(localStorage.getItem(LS.token) || '') &&
    String(preflight.telegramId || '') === String(tg?.initDataUnsafe?.user?.id || '') &&
    preflight.configLoaded === true &&
    preflight.runtimeAdmin2Config &&
    typeof preflight.runtimeAdmin2Config === 'object';

  if (preflightIsValid) {
    // index.html already completed the ordered preflight. Reuse its authenticated
    // config/IP result instead of repeating the same network requests.
    runtimeAdmin2Config = preflight.runtimeAdmin2Config;
    runtimeAdmin2ConfigLoaded = true;
    runtimeIsMainAdmin = preflight.isMainAdmin === true;
    cachedClientIpValue = String(preflight.ip || '');
    cachedClientIpAt = Date.now();
    cachedClientIp = String(preflight.ip || '');
    currentUserIpBlocked = preflight.isIpBlocked === true;
  } else {
    const ipCheckTask = startupWait(isIpBlocked(), 2500, false);
    const adminConfigTask = startupWait(pollAdmin2Config(), 4000, undefined);
    [currentUserIpBlocked] = await Promise.all([ipCheckTask, adminConfigTask]);
  }

  // Не продолжаем запуск приложения, если пользователь заблокирован по IP или Telegram ID.
  // loadAdmin2Config() уже загрузил конфигурацию и применил блокировки.
  if (await startupWait(applyRuntimeBlockings(), 2500, false)) {
    updateOnlineStatus();
    hidePreloader();
    return;
  }

  updateOnlineStatus();
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  if (!lang) {
    hideAllScreens();
    show($('screen-first'));
    $('lang-ru').onclick = () => firstEntry('ru');
    $('lang-en').onclick = () => firstEntry('en');
    // Экран выбора языка уже готов, поэтому не держим поверх него
    // общий прелоадер до завершения фоновой инициализации остальных модулей.
    hidePreloader();
  } else {
    applyLang(lang);
    const isAdmin = ADMIN_TOKENS.includes(localStorage.getItem(LS.token));
    const userStatusOk = await startupWait(checkUserStatus(isAdmin), 3000, true);
    if (userStatusOk && checkAppOpen(isAdmin)) {
      const kickBlocked = await startupWait(window.BuyAdCheckKickStatus?.(), 2500, false);
      if (kickBlocked) {
        updateOnlineStatus();
      } else {
      // Start session registration in parallel with the main-menu data load.
      // Session monitoring still starts only after GAS confirms the write.
      initializeSession().catch(error => console.warn('Background session initialization failed:', error));

      // Runtime restrictions were checked above; render the menu without repeating network checks.
      await startupWait(showMainMenu('both', true), 1000, undefined);
      // Фоновая загрузка списка реклам после запуска приложения.
      loadMyAds(true).catch(error => console.warn('Не удалось загрузить список реклам:', error));
      }
    }
    const langBtn = document.querySelector(`#settings-lang-buttons .seg[data-value="${lang}"]`);
    if (langBtn) langBtn.classList.add('active');
    const themeBtn = document.querySelector(`#settings-theme-buttons .seg[data-value="${theme}"]`);
    if (themeBtn) themeBtn.classList.add('active');
    // initialize app size
    const size = localStorage.getItem(APP_SIZE_LS) || 'normal';
    const sizeBtn = document.querySelector(`#settings-size-buttons .seg[data-value="${size}"]`);
    if (sizeBtn) sizeBtn.classList.add('active');
    applyAppSize(size);
    
    // Apply saved settings
    const closingConfirmationEnabled = localStorage.getItem(CLOSING_CONFIRMATION_LS) === 'true';
    applyClosingConfirmation(closingConfirmationEnabled);
    
    const settingsButtonPosition = parseInt(localStorage.getItem(SETTINGS_BTN_POSITION_LS) || '0');
    applySettingsButtonPosition(settingsButtonPosition);
    
    const appTitlePosition = parseInt(localStorage.getItem(APP_TITLE_POSITION_LS) || '0');
    applyAppTitlePosition(appTitlePosition);
  }

  const prioFirst = document.querySelector('#priority-buttons .seg:first-child');
  if (prioFirst) {
    prioFirst.classList.add('active');
    selectedPriority = prioFirst.dataset.value;
  }
  const platFirst = document.querySelector('#platform-buttons .seg:first-child');
  if (platFirst) {
    platFirst.classList.add('active');
    selectedPlatform = platFirst.dataset.value;
    updatePlatformListActive();
  }
  
  // Initialize token display on page load
  initTokenDisplay();
  initTelegramIdDisplay();

  } catch (startupError) {
    console.error('Application startup error:', startupError);
  } finally {
    window.__buyAdStartupInProgress = false;
    hidePreloader();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('input, textarea, select, button, [contenteditable]')) {
    document.activeElement?.blur();
  }
});

/* ========== LOCAL ADMIN COMMAND CHAT ========== */
(() => {
  'use strict';
  const COMMAND_LOCAL_PREFIX = 'buyAdMainCommandChat:';
  const commandKey = () => COMMAND_LOCAL_PREFIX + String(localStorage.getItem(LS.token) || '');
  const enabledForCurrentAdmin = () => !!getCurrentAdmin() && localStorage.getItem(commandKey()) === 'true';
  const commandSpecs = {
    '/c': '/c — Открывает меню проверки рекламы.',
    '/relist': '/relist — Открывает список ограниченных пользователей.',
    '/add_admin': '/add_admin Имя_Админа Токен_нового_админа Уровень_админа(1-5) — Добавляет администратора.',
    '/change_admin': '/change_admin Имя_Админа/токен_админа Уровень_Админа — Изменяет уровень и стандартные права администратора.',
    '/delete_admin': '/delete_admin Имя_Админа/токен_админа — Удаляет администратора.',
    '/tban': '/tban Токен Причина Срок(1-60 или -1 навсегда) no/yes — no скрывает имя администратора, yes показывает.',
    '/untban': '/untban Токен — Снимает блокировку по токену.',
    '/sban': '/sban IP-адрес Причина Срок(1-60 или -1 навсегда) no/yes — no скрывает имя администратора, yes показывает.',
    '/unsban': '/unsban IP-адрес — Снимает блокировку по IP.',
    '/search_ip': '/search_ip IP-адрес — Ищет аккаунты по IP.',
    '/tg_ban': '/tg_ban Telegram_ID Причина Срок(1-60 или -1 навсегда) no/yes — no скрывает имя администратора, yes показывает.',
    '/untg_ban': '/untg_ban Telegram_ID — Снимает блокировку по Telegram ID.',
    '/cblock': '/cblock Тип(1 токен, 2 Telegram ID, 3 IP) Идентификатор Причина Срок(1-60 или -1 навсегда) no/yes — no скрывает имя администратора, yes показывает.',
    '/uncblock': '/uncblock Тип(1 токен, 2 Telegram ID, 3 IP) Идентификатор — Снимает запрет на создание и редактирование рекламы.',
    '/cban': '/cban число(1 отключить, 2 включить) — Управляет созданием рекламы для всех.',
    '/rban': '/rban число(1 отключить, 2 включить) — Управляет редактированием рекламы для всех.',
    '/payments': '/payments число(1 отключить, 2 включить) — Управляет платежами.',
    '/referals': '/referals число(1 отключить, 2 включить) — Управляет реферальной системой.',
    '/close_app': '/close_app число(1 закрыть, 2 открыть) — Закрывает или открывает приложение.',
    '/gases': '/gases число(1 отключить, 2 включить) — Управляет обращениями к GAS.',
    '/warn': '/warn Telegram_ID/Токен Причина Количество(1-3) no/yes — no скрывает имя администратора, yes показывает.',
    '/unwarn': '/unwarn Telegram_ID/Токен — Снимает предупреждения.',
    '/users': '/users — Показывает таблицу пользователей из Google Sheets.',
    '/plist': '/plist — Показывает IP-совпадения и агрегированные технические сигналы безопасности.',
    '/user': '/user Telegram_ID/Токен_пользователя — Показывает данные одного пользователя.',
    '/t_notify': '/t_notify [Telegram_ID/Токен] Сообщение Время_в_секундах no/yes — Баннер всем активным пользователям или выбранному пользователю. yes — «Главный администратор», no — «Администрация».',
    '/app': '/app [1] [2] [3] [4] [5] [6] — 1: создание рекламы (1 выкл., 2 вкл.); 2: редактирование рекламы (1 выкл., 2 вкл.); 3: платежи (1 выкл., 2 вкл.); 4: рефералы (1 выкл., 2 вкл.); 5: приложение (1 закрыть, 2 открыть); 6: обращения к GAS (1 выкл., 2 вкл.). Пример: /app 2 2 2 2 2 2 — включить всё.',
    '/stats': '/stats Telegram_ID/Токен — Открывает статистику пользователя.',
    '/alist': '/alist Telegram_ID/Токен — Показывает список наказаний пользователя.',
    '/all': '/all — Показывает команды, доступные вашему уровню и правам администратора.',
    '/tcopy': '/tcopy — Копирует ваш токен пользователя.',
    '/tdcopy': '/tdcopy — Копирует ваш Telegram ID.',
    '/icopy': '/icopy — Определяет и копирует ваш IP-адрес.',
    '/kick': '/kick Telegram_ID/Токен_пользователя Причина no/yes — Отключает пользователя от приложения. no скрывает имя администратора, yes показывает.',
    '/kick_all': '/kick_all Причина no/yes — Отключает всех пользователей приложения. no скрывает имя администратора, yes показывает.',
    '/reload': '/reload Telegram_ID/Токен/IP-адрес_пользователя — Немедленно перезапускает приложение у выбранных пользователей.',
    '/reload_time': '/reload_time Telegram_ID/Токен/IP-адрес_пользователя Время(в минутах) Время(в секундах) — Планирует перезапуск для выбранных пользователей.',
    '/reload_all': '/reload_all — Немедленно перезапускает приложение у всех пользователей.',
    '/reload_all_time': '/reload_all_time Время(в минутах) Время(в секундах) — Планирует перезапуск приложения у всех пользователей.',
    '/chat_off': '/chat_off — Убирает поле команд из главного меню.',
    '/fban': '/fban Telegram_ID/Токен — Блокирует все поля ввода пользователя.',
    '/unfban': '/unfban Telegram_ID/Токен — Снимает блокировку полей ввода.',
    '/uclose': '/uclose Telegram_ID/Токен — Закрывает приложение пользователя.',
    '/uopen': '/uopen Telegram_ID/Токен — Снимает ограничение закрытия приложения.',
    '/settings_block': '/settings_block Telegram_ID/Токен — Запрещает изменение настроек.',
    '/unsettings_block': '/unsettings_block Telegram_ID/Токен — Снимает запрет изменения настроек.',
    '/block_stats': '/block_stats Telegram_ID/Токен — Запрещает просмотр статистики рекламы.',
    '/unblock_stats': '/unblock_stats Telegram_ID/Токен — Снимает запрет просмотра статистики.',
    '/freeze_block': '/freeze_block Telegram_ID/Токен — Запрещает заморозку рекламы.',
    '/unfreeze_block': '/unfreeze_block Telegram_ID/Токен — Снимает запрет заморозки рекламы.',
    '/delete_block': '/delete_block Telegram_ID/Токен — Запрещает удаление рекламы.',
    '/undelete_block': '/undelete_block Telegram_ID/Токен — Снимает запрет удаления рекламы.',
    '/ref_block': '/ref_block Telegram_ID/Токен — Отключает реферальную систему.',
    '/unref_block': '/unref_block Telegram_ID/Токен — Снимает запрет реферальной системы.',
    '/user_joke': '/user_joke Telegram_ID/Токен — Включает случайное перенаправление при нажатии кнопок главного меню и «Назад».',
    '/user_unjoke': '/user_unjoke Telegram_ID/Токен — Отключает случайное перенаправление.',
    '/user_cblock': '/user_cblock Telegram_ID/Токен — Отключает платежи для выбранного пользователя.',
    '/user_cunblock': '/user_cunblock Telegram_ID/Токен — Включает платежи обратно.',
    '/user_notify': '/user_notify Telegram_ID/Токен Сообщение no/yes — Отправляет запрос на ответ с полем ввода и кнопкой отправки. no — имя администратора скрыто; yes — показывается.',
    '/user_unnotify': '/user_unnotify Telegram_ID/Токен — Отменяет ожидающий запрос уведомления и поле ответа у пользователя.'
  };
  let commandFormatTimer = null;
  function commandMessage(title, message, isError = false) {
    clearTimeout(commandFormatTimer);
    const status = $('main-admin-command-status');
    if (status) {
      status.hidden = false;
      status.textContent = String(message || '');
      status.style.color = isError ? '#e05b67' : '';
    }
    openModal(title, message);
  }
  function commandError(command, details) {
    window.__buyAdCommandFailed = true;
    const structure = commandSpecs[command] || '/' + command + ' {структура}';
    const status = $('main-admin-command-status');
    if (status) {
      clearTimeout(commandFormatTimer);
      status.hidden = false;
      status.style.color = '#e05b67';
      status.textContent = (details ? details + '\n\n' : '') + buyAdUiText('Правильный формат:\n','Correct format:\n') + structure;
      commandFormatTimer = setTimeout(() => { status.hidden = true; }, 5000);
    }
    return false;
  }
  function requireCommandPermission(action, target) {
    const allowed = adminGuard(action, target);
    if (!allowed) window.__buyAdCommandFailed = true;
    return allowed;
  }
  function commandHideName(flag) {
    if (!['no','yes'].includes(String(flag || '').toLowerCase())) throw new Error('Последний параметр должен быть no или yes.');
    const hidden = String(flag).toLowerCase() === 'no';
    if (hidden && (!adminHasPermission('hideNameOnBan') || Number(getCurrentAdmin()?.admin_level) !== 5)) {
      throw new Error('Скрывать имя при блокировке может только администратор 5-го уровня с соответствующим правом.');
    }
    return hidden;
  }
  function commandDuration(value) {
    const days = Number(value);
    if (!Number.isInteger(days) || (days !== -1 && (days < 1 || days > 60))) throw new Error('Срок должен быть целым числом от 1 до 60 или -1 для бессрочной блокировки.');
    if (days === -1 && Number(getCurrentAdmin()?.admin_level || 0) < 3) throw new Error('Бессрочную блокировку могут выдавать только администраторы 3-го уровня и выше.');
    return days === -1 ? null : days;
  }
  function commandExpiry(days) {
    return days == null ? null : new Date(Date.now() + days * 86400000).toISOString();
  }
  function commandTargetIsAdmin(identifier) {
    const value = String(identifier || '').trim();
    return (typeof ADMINS !== 'undefined' ? ADMINS : []).some(item =>
      [item.admin_token,item.adminToken,item.token,item.telegram_id,item.telegramId,item.admin_telegram_id,item.adminTelegramId,item.user_id,item.userId]
        .filter(Boolean).map(String).includes(value)
    );
  }
  function findAdminByNameOrToken(value) {
    const normalized = String(value || '').replace(/_/g, ' ').trim().toLowerCase();
    return (typeof ADMINS !== 'undefined' ? ADMINS : []).find(item =>
      String(item.admin_token || '').toLowerCase() === String(value || '').trim().toLowerCase() ||
      String(item.admin_name || '').trim().toLowerCase() === normalized
    ) || null;
  }
  function commandDescription(spec, command) {
    const lang = localStorage.getItem(LS.lang) || 'ru';
    const descriptions = {
      '/c': 'Открывает меню проверки и модерации рекламы.',
      '/relist': 'Показывает список пользователей, для которых действуют ограничения.',
      '/add_admin': 'Добавляет нового администратора с указанным уровнем доступа.',
      '/change_admin': 'Изменяет уровень и стандартные права администратора.',
      '/delete_admin': 'Удаляет администратора из реестра.',
      '/tban': 'Блокирует пользователя по токену на указанный срок.',
      '/untban': 'Снимает блокировку, установленную по токену.',
      '/sban': 'Блокирует указанный IP-адрес. Блокировка применяется к пользователям с совпадающим текущим или сохранённым IP.',
      '/unsban': 'Снимает блокировку указанного IP-адреса.',
      '/search_ip': 'Ищет Telegram-аккаунты, у которых обнаруживался указанный IP.',
      '/tg_ban': 'Блокирует пользователя по Telegram ID.',
      '/untg_ban': 'Снимает блокировку по Telegram ID.',
      '/cblock': 'Запрещает создание и редактирование рекламы по токену, Telegram ID или IP.',
      '/uncblock': 'Снимает ограничение на создание и редактирование рекламы.',
      '/cban': 'Включает или отключает создание рекламы для всех пользователей.',
      '/rban': 'Включает или отключает редактирование рекламы для всех пользователей.',
      '/payments': 'Включает или отключает платежи в приложении.',
      '/referals': 'Включает или отключает реферальную систему.',
      '/close_app': 'Закрывает или снова открывает приложение для пользователей.',
      '/gases': 'Включает или отключает обращения приложения к Google Apps Script.',
      '/warn': 'Выдаёт пользователю указанное количество предупреждений с причиной.',
      '/unwarn': 'Снимает активные предупреждения пользователя.',
      '/users': 'Показывает таблицу пользователей из Google Sheets.',
      '/plist': 'Показывает совпадения IP и технические сигналы, требующие ручной проверки.',
      '/user': 'Показывает сведения о выбранном пользователе.',
      '/t_notify': 'Отправляет временное уведомление всем активным пользователям или выбранному пользователю.',
      '/app': 'Позволяет одним вызовом изменить доступность основных функций приложения.',
      '/stats': 'Открывает статистику выбранного пользователя.',
      '/alist': 'Показывает список блокировок и ограничений выбранного пользователя.',
      '/all': 'Показывает команды, доступные текущему администратору.',
      '/tcopy': 'Копирует токен текущего пользователя.',
      '/tdcopy': 'Копирует Telegram ID текущего пользователя.',
      '/icopy': 'Определяет и копирует текущий IP-адрес.',
      '/kick': 'Отключает выбранного пользователя от приложения.',
      '/kick_all': 'Отключает всех пользователей от приложения.',
      '/reload': 'Немедленно перезапускает приложение у выбранных пользователей.',
      '/reload_time': 'Планирует перезапуск приложения у выбранных пользователей.',
      '/reload_all': 'Немедленно перезапускает приложение у всех пользователей.',
      '/reload_all_time': 'Планирует перезапуск приложения у всех пользователей.',
      '/fban': 'Отключает через disabled все поля ввода пользователя: input, textarea, select и другие редактируемые поля.',
      '/unfban': 'Снимает отключение полей ввода пользователя.',
      '/uclose': 'Принудительно закрывает приложение у выбранного пользователя.',
      '/uopen': 'Снимает ограничение, запрещающее пользователю открывать приложение.',
      '/settings_block': 'Запрещает изменять настройки выбранного пользователя.',
      '/unsettings_block': 'Снимает запрет на изменение настроек.',
      '/block_stats': 'Запрещает выбранному пользователю просматривать статистику рекламы.',
      '/unblock_stats': 'Снимает запрет на просмотр статистики рекламы.',
      '/freeze_block': 'Запрещает замораживать рекламные объявления.',
      '/unfreeze_block': 'Снимает запрет на заморозку рекламы.',
      '/delete_block': 'Запрещает удалять рекламные объявления.',
      '/undelete_block': 'Снимает запрет на удаление рекламы.',
      '/ref_block': 'Отключает реферальную систему для выбранного пользователя.',
      '/unref_block': 'Снимает ограничение реферальной системы.',
      '/user_joke': 'Включает случайное перенаправление пользователя при нажатии кнопок главного меню и «Назад».',
      '/user_unjoke': 'Отключает случайное перенаправление.',
      '/user_cblock': 'Отключает платежи для выбранного пользователя.',
      '/user_cunblock': 'Снова разрешает платежи выбранному пользователю.',
      '/user_notify': 'Отправляет пользователю сообщение с запросом ответа через поле ввода и кнопку отправки. no скрывает имя администратора, yes показывает его.',
      '/user_unnotify': 'Отменяет ожидающий запрос уведомления.',
      '/chat_off': 'Скрывает поле команд в главном меню для текущего администратора.'
    };
    const english = {
      '/c': 'Opens the ad review and moderation screen.',
      '/relist': 'Shows users who currently have restrictions.',
      '/add_admin': 'Adds an administrator with the specified access level.',
      '/change_admin': 'Changes an administrator’s level and default permissions.',
      '/delete_admin': 'Removes an administrator from the registry.',
      '/tban': 'Blocks a user by token for the specified duration.',
      '/untban': 'Removes a token-based ban.',
      '/sban': 'Blocks an IP address for users matching the current or saved IP.',
      '/unsban': 'Removes an IP-address ban.',
      '/search_ip': 'Finds Telegram accounts associated with the specified IP.',
      '/tg_ban': 'Blocks a user by Telegram ID.',
      '/untg_ban': 'Removes a Telegram ID ban.',
      '/cblock': 'Restricts ad creation and editing by token, Telegram ID, or IP.',
      '/uncblock': 'Removes the ad creation and editing restriction.',
      '/cban': 'Enables or disables ad creation for all users.',
      '/rban': 'Enables or disables ad editing for all users.',
      '/payments': 'Enables or disables payments in the app.',
      '/referals': 'Enables or disables the referral system.',
      '/close_app': 'Closes or reopens the app for users.',
      '/gases': 'Enables or disables app requests to Google Apps Script.',
      '/warn': 'Issues the specified number of warnings with a reason.',
      '/unwarn': 'Removes active warnings from a user.',
      '/users': 'Shows the users table from Google Sheets.',
      '/plist': 'Shows IP matches and technical signals for manual review.',
      '/user': 'Shows details for the selected user.',
      '/t_notify': 'Sends a temporary notice to all active users or a selected user.',
      '/app': 'Changes availability of the app’s main features in one command.',
      '/stats': 'Opens statistics for the selected user.',
      '/alist': 'Shows bans and restrictions for the selected user.',
      '/all': 'Shows commands available to the current administrator.',
      '/tcopy': 'Copies the current user token.',
      '/tdcopy': 'Copies the current Telegram ID.',
      '/icopy': 'Detects and copies the current IP address.',
      '/kick': 'Disconnects the selected user from the app.',
      '/kick_all': 'Disconnects all users from the app.',
      '/reload': 'Immediately reloads the app for selected users.',
      '/reload_time': 'Schedules an app reload for selected users.',
      '/reload_all': 'Immediately reloads the app for all users.',
      '/reload_all_time': 'Schedules an app reload for all users.',
      '/fban': 'Disables all user input fields using the disabled state, including inputs, textareas, selects and other editable fields.',
      '/unfban': 'Re-enables the user input fields.',
      '/uclose': 'Force-closes the app for the selected user.',
      '/uopen': 'Removes the restriction that prevents the user from opening the app.',
      '/settings_block': 'Prevents the selected user from changing settings.',
      '/unsettings_block': 'Removes the settings-change restriction.',
      '/block_stats': 'Prevents the selected user from viewing ad statistics.',
      '/unblock_stats': 'Removes the ad-statistics viewing restriction.',
      '/freeze_block': 'Prevents the user from freezing ads.',
      '/unfreeze_block': 'Removes the ad-freezing restriction.',
      '/delete_block': 'Prevents the user from deleting ads.',
      '/undelete_block': 'Removes the ad-deletion restriction.',
      '/ref_block': 'Disables the referral system for the selected user.',
      '/unref_block': 'Removes the referral-system restriction.',
      '/user_joke': 'Enables random redirects when the user taps main-menu or Back buttons.',
      '/user_unjoke': 'Disables random redirects.',
      '/user_cblock': 'Disables payments for the selected user.',
      '/user_cunblock': 'Enables payments again for the selected user.',
      '/user_notify': 'Sends the user a message with a reply field and submit button. no hides the admin name; yes shows it.',
      '/user_unnotify': 'Cancels the pending user notification.',
      '/chat_off': 'Hides the command field in the main menu for the current administrator.'
    };
    const structure = String(spec || '').split(' — ')[0] || command;
    return {
      structure,
      description: (lang === 'en' ? english[command] : descriptions[command]) || ''
    };
  }
  function renderAvailableCommandsDialog() {
    const groups = [
      { title: buyAdUiText('Проверка и работа с пользователями','Review and users'), commands:['/c','/relist','/users','/user','/plist','/stats','/alist','/warn','/unwarn'] },
      { title: buyAdUiText('Блокировки и ограничения','Bans and restrictions'), commands:['/tban','/untban','/sban','/unsban','/tg_ban','/untg_ban','/cblock','/uncblock'] },
      { title: buyAdUiText('Персональные ограничения','Personal restrictions'), commands:['/fban','/unfban','/uclose','/uopen','/settings_block','/unsettings_block','/block_stats','/unblock_stats','/freeze_block','/unfreeze_block','/delete_block','/undelete_block','/ref_block','/unref_block','/user_joke','/user_unjoke','/user_cblock','/user_cunblock','/user_notify','/user_unnotify'] },
      { title: buyAdUiText('Управление приложением','App management'), commands:['/app','/t_notify','/cban','/rban','/payments','/referals','/close_app','/gases'] },
      { title: buyAdUiText('Администраторы','Administrators'), commands:['/add_admin','/change_admin','/delete_admin'] },
      { title: buyAdUiText('Отключение и перезапуск','Disconnect and restart'), commands:['/kick','/kick_all','/reload','/reload_time','/reload_all','/reload_all_time'] },
      { title: buyAdUiText('Мои данные и настройки','My data and settings'), commands:['/tcopy','/tdcopy','/icopy','/chat_off'] }
    ];
    const root = document.createElement('div');
    root.className = 'available-commands-list';
    const intro = document.createElement('p');
    intro.className = 'available-commands-intro';
    intro.textContent = buyAdUiText('Показаны только команды, доступные с вашим текущим уровнем и разрешениями. Нажмите на команду, чтобы подставить её в поле ввода.','Only commands available to your current level and permissions are shown. Tap a command to insert it into the input field.');
    root.appendChild(intro);
    groups.forEach(group => {
      const available = group.commands.filter(command => commandAllowedForCurrentAdmin(command));
      if (!available.length) return;
      const section = document.createElement('section');
      section.className = 'available-commands-section';
      const heading = document.createElement('h3');
      heading.textContent = group.title;
      section.appendChild(heading);
      available.forEach(command => {
        const details = commandDescription(commandSpecs[command], command);
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'available-command-item';
        const name = document.createElement('span');
        name.className = 'available-command-name';
        name.textContent = command;
        const structure = document.createElement('span');
        structure.className = 'available-command-structure';
        structure.textContent = details.structure;
        const description = document.createElement('span');
        description.className = 'available-command-description';
        description.textContent = details.description;
        item.append(name, structure, description);
        item.addEventListener('click', () => {
          const input = $('main-admin-command-input');
          if (input) {
            input.value = command + ' ';
            input.focus();
            renderAdminCommandHints();
          }
          closeModal();
          hideAllScreens();
          show($('screen-main'));
          refreshBackButton();
        });
        section.appendChild(item);
      });
      root.appendChild(section);
    });
    openModal(buyAdUiText('Справочник команд','Command reference'), root);
  }
  function commandAllowedForCurrentAdmin(command) {
    const admin = getCurrentAdmin();
    if (!admin || Number(admin.admin_level) < 1) return false;
    const level = Number(admin.admin_level);
    const permission = name => adminHasPermission(name);
    const checks = {
      '/all': true, '/tcopy': true, '/tdcopy': true, '/icopy': level >= 5, '/chat_off': true,
      '/c': permission('reviewAds'), '/relist': permission('viewRestricted'),
      '/add_admin': canManageAdminRegistry(), '/change_admin': canManageAdminRegistry(), '/delete_admin': canManageAdminRegistry(),
      '/tban': permission('banToken'), '/untban': permission('unban'),
      '/sban': permission('banIp'), '/unsban': permission('unbanIp'),
      '/search_ip': level === 5 && permission('viewOwnIp'),
      '/tg_ban': permission('banTelegramId'), '/untg_ban': permission('unbanTelegramId'),
      '/cblock': permission('restrictAds'), '/uncblock': permission('restrictAds'),
      '/cban': permission('globalCreateToggle'), '/rban': permission('globalCreateToggle'),
      '/payments': permission('globalCreateToggle'), '/referals': level >= 4 && permission('globalCreateToggle'),
      '/close_app': permission('globalCreateToggle'), '/gases': permission('globalCreateToggle'),
      '/warn': level >= 2, '/unwarn': level >= 2,
      '/users': level >= 2, '/user': level >= 2,
      '/plist': level === 5 && permission('viewOwnIp'),
      '/app': level >= 4,
      '/t_notify': level >= 5,
      '/stats': permission('viewUserStatistics'), '/alist': permission('viewUserStatistics'),
      '/kick': level >= 2 && permission('kickUser'),
      '/kick_all': level >= 2 && permission('kickUser'),
      '/reload': level >= 4 && permission('kickUser'),
      '/reload_time': level >= 4 && permission('kickUser'),
      '/reload_all': level >= 4 && permission('kickUser'),
      '/reload_all_time': level >= 4 && permission('kickUser'),
      '/fban': level === 5, '/unfban': level === 5,
      '/uclose': level === 5, '/uopen': level === 5,
      '/settings_block': level === 5, '/unsettings_block': level === 5,
      '/block_stats': level === 5, '/unblock_stats': level === 5,
      '/freeze_block': level === 5, '/unfreeze_block': level === 5,
      '/delete_block': level === 5, '/undelete_block': level === 5,
      '/ref_block': level === 5, '/unref_block': level === 5,
      '/user_joke': level === 5, '/user_unjoke': level === 5, '/user_cblock': level === 5, '/user_cunblock': level === 5, '/user_notify': level === 5, '/user_unnotify': level === 5
    };
    return checks[command] === true;
  }
  function getAvailableAdminCommands() {
    return Object.entries(commandSpecs)
      .filter(([command]) => commandAllowedForCurrentAdmin(command))
      .map(([command, spec]) => spec)
      .join('\n');
  }
  function kickGasRequest(action, payload = {}) {
    const endpoint = typeof GAS_KICK_URL === 'string' ? GAS_KICK_URL.trim() : '';
    if (!endpoint) throw new Error('Сервис киков ещё не подключён. Сначала разверните google-apps-script/kick/Code.gs и укажите GAS_KICK_URL в kick-config.js.');
    const callbackName = 'buyAdKickCallback_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    const scriptTag = document.createElement('script');
    const query = new URLSearchParams({
      action,
      callback: callbackName,
      initData: String(tg?.initData || ''),
      payload: JSON.stringify({ ...payload, userToken: String(localStorage.getItem(LS.token) || '') })
    });
    return new Promise((resolve, reject) => {
      let settled = false;
      const cleanup = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        delete window[callbackName];
        scriptTag.remove();
      };
      const timer = setTimeout(() => { cleanup(); reject(new Error('Сервис киков не ответил вовремя.')); }, 12000);
      window[callbackName] = result => {
        cleanup();
        if (!result || result.success !== true) reject(new Error(result?.error || 'Сервис киков отклонил запрос.'));
        else resolve(result);
      };
      scriptTag.onerror = () => { cleanup(); reject(new Error('Не удалось связаться с сервисом киков.')); };
      scriptTag.src = endpoint + (endpoint.includes('?') ? '&' : '?') + query.toString();
      document.head.appendChild(scriptTag);
    });
  }
  function showKickedScreen(data) {
    const reason = String(data?.reason || '').trim() || 'Не указана';
    const adminNameHidden = data?.adminNameHidden === true || String(data?.adminNameHidden || '').toLowerCase() === 'true';
    const adminName = adminNameHidden ? 'Скрыто' : (String(data?.adminName || '').trim() || 'Не указан');
    if ($('kicked-screen-reason')) $('kicked-screen-reason').textContent = buyAdUiText('Причина: ','Reason: ') + reason + '.';
    if ($('kicked-screen-admin')) $('kicked-screen-admin').textContent = buyAdUiText('Админ: ','Admin: ') + adminName + '.';
    hideAllScreens();
    show($('screen-kicked'));
    if (tg?.SettingsButton) tg.SettingsButton.hide();
    window.__buyAdConsentAccessAllowed = false;
    window.dispatchEvent(new Event('buyad:consent-access-changed'));
  }
  const RELOAD_CONSUMED_KEY = 'buyAdConsumedReloadEvents';
  let activeReloadTimer = null;
  let scheduledReloadBannerTimer = null;
  let activeScheduledReloadEvent = null;
  const scheduledReloadTimers = new Map();
  function consumedReloadEvents() {
    try { const value = JSON.parse(localStorage.getItem(RELOAD_CONSUMED_KEY) || '[]'); return Array.isArray(value) ? value.map(String) : []; }
    catch (_) { return []; }
  }
  function markReloadConsumed(eventId) {
    const ids = consumedReloadEvents().filter(id => id !== String(eventId));
    ids.push(String(eventId));
    localStorage.setItem(RELOAD_CONSUMED_KEY, JSON.stringify(ids.slice(-100)));
  }
  function formatReloadCountdown(milliseconds) {
    const total = Math.max(0, Math.ceil(milliseconds / 1000));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return [hours, minutes, seconds].map(value => String(value).padStart(2, '0')).join(':');
  }
  function renderRemoteReloadBanner() {
    const banner = $('remote-reload-banner');
    if (!banner || !activeScheduledReloadEvent) return;
    const lang = localStorage.getItem(LS.lang) || 'ru';
    const dictionary = i18n[lang] || i18n.ru;
    const remaining = Number(activeScheduledReloadEvent.scheduledAt) - Date.now();
    if (remaining <= 0) { banner.hidden = true; return; }
    const countdown = formatReloadCountdown(remaining);
    banner.textContent = (dictionary.reloadBannerAttention || 'Внимание!') + '\n' +
      (dictionary.reloadBannerText || 'Приложение перезапустится через:') + '\n' + countdown;
    banner.hidden = false;
  }
  function updateRemoteReloadBanner(events) {
    const banner = $('remote-reload-banner');
    if (!banner) return;
    const now = Date.now();
    const next = (Array.isArray(events) ? events : []).filter(event => Number(event.scheduledAt) > now)
      .sort((a,b) => Number(a.scheduledAt) - Number(b.scheduledAt))[0];
    if (!next) {
      activeScheduledReloadEvent = null;
      banner.hidden = true;
      if (scheduledReloadBannerTimer) clearInterval(scheduledReloadBannerTimer);
      scheduledReloadBannerTimer = null;
      return;
    }
    activeScheduledReloadEvent = next;
    renderRemoteReloadBanner();
    if (!scheduledReloadBannerTimer) {
      scheduledReloadBannerTimer = setInterval(() => {
        if (!activeScheduledReloadEvent || Number(activeScheduledReloadEvent.scheduledAt) <= Date.now()) {
          const currentBanner = $('remote-reload-banner');
          if (currentBanner) currentBanner.hidden = true;
          clearInterval(scheduledReloadBannerTimer);
          scheduledReloadBannerTimer = null;
          return;
        }
        renderRemoteReloadBanner();
      }, 1000);
    }
  }
  function showRemoteRestart(event) {
    const eventId = String(event.eventId || '');
    if (!eventId || consumedReloadEvents().includes(eventId)) return false;
    markReloadConsumed(eventId);
    const overlay = $('remote-reload-screen');
    const seconds = Math.max(1, Math.min(300, Number(event.durationSeconds) || 5));
    if (!overlay) { setTimeout(() => window.location.reload(), seconds * 1000); return true; }
    const lang = localStorage.getItem(LS.lang) || 'ru';
    const dictionary = i18n[lang] || i18n.ru;
    if ($('remote-reload-title')) $('remote-reload-title').textContent = dictionary.reloadScreenTitle || 'Приложение перезапускается';
    if ($('remote-reload-detail')) $('remote-reload-detail').textContent =
      (dictionary.reloadWaitText || 'Пожалуйста, ожидайте пока приложение перезапустится.') + '\n' +
      (dictionary.reloadWaitSubtext || 'Перезапуск может занять некоторое время.');
    overlay.hidden = false;
    document.body.classList.add('remote-reload-lock');
    if (tg?.SettingsButton) tg.SettingsButton.hide();
    clearTimeout(activeReloadTimer);
    activeReloadTimer = setTimeout(() => window.location.reload(), seconds * 1000);
    return true;
  }
  function applyRemoteReloadEvents(events) {
    const list = Array.isArray(events) ? events : [];
    updateRemoteReloadBanner(list);
    const now = Date.now();
    const consumed = consumedReloadEvents();
    list.forEach(event => {
      const id = String(event.eventId || '');
      const at = Number(event.scheduledAt);
      if (!id || consumed.includes(id) || !Number.isFinite(at) || at <= now || scheduledReloadTimers.has(id)) return;
      const timer = setTimeout(() => {
        scheduledReloadTimers.delete(id);
        showRemoteRestart(event);
      }, Math.min(2147483000, Math.max(0, at - now)));
      scheduledReloadTimers.set(id, timer);
    });
    const due = list.filter(event => Number(event.scheduledAt) <= now &&
      now <= Number(event.scheduledAt) + Math.max(Math.max(1, Number(event.durationSeconds) || 5) * 1000, 30000))
      .filter(event => !consumed.includes(String(event.eventId || '')))
      .sort((a,b) => Number(a.scheduledAt) - Number(b.scheduledAt));
    if (due.length) return showRemoteRestart(due[0]);
    return false;
  }
  async function checkKickStatus() {
    if (!GAS_KICK_URL || !tg?.initData || $('screen-kicked') && !$('screen-kicked').hidden) return false;
    try {
      const ip = cachedClientIp || await getClientIp() || '';
      if (ip) cachedClientIp = ip;
      const result = await kickGasRequest('checkKick', { clientIp: ip });
      if (result.kicked === true) { showKickedScreen(result); return true; }
      applyUserNotifications(result.notifications || []);
      return applyRemoteReloadEvents(result.reloadEvents || []);
    } catch (error) {
      console.warn('Не удалось проверить статус кика/перезапуска:', error);
    }
    return false;
  }

  const NOTIFY_CONSUMED_KEY='buyAdConsumedNotifications';
  let notificationPollTimer=null,activeNotificationTimer=null;
  function consumedNotifications(){try{const a=JSON.parse(localStorage.getItem(NOTIFY_CONSUMED_KEY)||'[]');return Array.isArray(a)?a.map(String):[];}catch(_){return[];}}
  function showUserNotification(event){
    const id=String(event.eventId||'');
    if(!id||consumedNotifications().includes(id))return;
    const ids=consumedNotifications();
    ids.push(id);
    localStorage.setItem(NOTIFY_CONSUMED_KEY,JSON.stringify(ids.slice(-100)));

    let banner=$('user-notification-banner');
    if(!banner){
      if(!document.getElementById('buyad-notification-styles')){
        const style=document.createElement('style');
        style.id='buyad-notification-styles';
        style.textContent=`
          @keyframes buyAdNoticeIn {
            from { opacity:0; transform:translate(-50%,-12px) scale(.985); }
            to { opacity:1; transform:translate(-50%,0) scale(1); }
          }
          @keyframes buyAdNoticeOut {
            from { opacity:1; transform:translate(-50%,0) scale(1); }
            to { opacity:0; transform:translate(-50%,-8px) scale(.99); }
          }
          #user-notification-banner {
            position:fixed; z-index:10050;
            top:calc(env(safe-area-inset-top, 0px) + 26px);
            left:50%; width:calc(100% - 32px); max-width:560px;
            box-sizing:border-box; overflow:hidden;
            padding:0; border:1px solid var(--border-color, #394155);
            border-radius:18px;
            background:linear-gradient(135deg,rgba(35,47,76,.98),rgba(20,28,46,.98));
            color:var(--text-color,#f4f6ff);
            box-shadow:0 14px 38px rgba(0,0,0,.34),0 2px 8px rgba(0,0,0,.16);
            backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px);
            transform:translateX(-50%);
            animation:buyAdNoticeIn .24s cubic-bezier(.2,.75,.25,1) both;
          }
          #user-notification-banner .buyad-notice-accent {
            height:3px; width:100%;
            background:linear-gradient(90deg,#536dfe,#8c9bff,#536dfe);
          }
          #user-notification-banner .buyad-notice-content { padding:14px 17px 16px; }
          #user-notification-banner .buyad-notice-heading {
            display:flex; align-items:center; gap:9px;
            margin:0 0 7px; font-size:14px; line-height:1.3;
            font-weight:700; letter-spacing:.01em; opacity:.96;
          }
          #user-notification-banner .buyad-notice-dot {
            flex:0 0 8px; width:8px; height:8px; border-radius:50%;
            background:#8192ff; box-shadow:0 0 10px rgba(129,146,255,.7);
          }
          #user-notification-banner .buyad-notice-message {
            margin:0; font-size:15px; line-height:1.45;
            font-weight:450; white-space:pre-wrap; overflow-wrap:anywhere;
          }
          @media (prefers-reduced-motion:reduce) {
            #user-notification-banner { animation:none; }
          }
        `;
        document.head.appendChild(style);
      }
      banner=document.createElement('div');
      banner.id='user-notification-banner';
      banner.setAttribute('role','status');
      banner.setAttribute('aria-live','polite');
      const accent=document.createElement('div');
      accent.className='buyad-notice-accent';
      const content=document.createElement('div');
      content.className='buyad-notice-content';
      const heading=document.createElement('div');
      heading.className='buyad-notice-heading';
      const dot=document.createElement('span');
      dot.className='buyad-notice-dot';
      const sender=document.createElement('span');
      sender.className='buyad-notice-sender';
      heading.append(dot,sender);
      const message=document.createElement('p');
      message.className='buyad-notice-message';
      content.append(heading,message);
      banner.append(accent,content);
      document.body.appendChild(banner);
    }
    clearTimeout(activeNotificationTimer);
    const sender=banner.querySelector('.buyad-notice-sender');
    const message=banner.querySelector('.buyad-notice-message');
    if(sender)sender.textContent=event.showChief===true?buyAdUiText('Главный администратор','Chief administrator'):buyAdUiText('Администрация','Administration');
    if(message)message.textContent=String(event.message||'').replace(/\\n/g,'\n');
    banner.hidden=false;
    banner.style.animation='none';
    void banner.offsetWidth;
    banner.style.animation='buyAdNoticeIn .24s cubic-bezier(.2,.75,.25,1) both';
    const seconds=Math.max(1,Math.min(86400,Number(event.durationSeconds)||5));
    activeNotificationTimer=setTimeout(()=>{
      if(!banner.isConnected)return;
      banner.style.animation='buyAdNoticeOut .18s ease-in both';
      setTimeout(()=>{if(banner.isConnected)banner.hidden=true;},180);
    },seconds*1000);
  }
  function applyUserNotifications(events){(Array.isArray(events)?events:[]).forEach(showUserNotification);}
  function startUserNotificationPolling(){
    if(notificationPollTimer||!GAS_KICK_URL||!tg?.initData)return;
    notificationPollTimer=setInterval(async()=>{
      if(document.visibilityState==='hidden'||!tg?.initData)return;
      try{const ip=cachedClientIp||await getClientIp()||'';const result=await kickGasRequest('checkKick',{clientIp:ip});if(result.kicked===true){showKickedScreen(result);return;}applyRemoteReloadEvents(result.reloadEvents||[]);applyUserNotifications(result.notifications||[]);}
      catch(error){console.warn('Не удалось проверить уведомления:',error);}
    },10000);
  }

  function showKickUserDialog() {
    const body = document.createElement('div');
    body.className = 'stack-sm';
    const targetLabel = document.createElement('label');
    targetLabel.className = 'field__label';
    targetLabel.textContent = buyAdUiText('Telegram ID или токен пользователя','User Telegram ID or token');
    const target = document.createElement('input');
    target.className = 'textarea';
    target.placeholder = buyAdUiText('Введите Telegram ID или токен','Enter Telegram ID or token');
    target.autocomplete = 'off';
    targetLabel.appendChild(target);
    const reasonLabel = document.createElement('label');
    reasonLabel.className = 'field__label';
    reasonLabel.textContent = buyAdUiText('Причина (необязательно)','Reason (optional)');
    const reason = document.createElement('textarea');
    reason.className = 'textarea';
    reason.rows = 3;
    reason.placeholder = buyAdUiText('Не указана','Not specified');
    reasonLabel.appendChild(reason);
    const hideLabel = document.createElement('label');
    hideLabel.className = 'field__label';
    hideLabel.textContent = buyAdUiText('Отображение имени администратора','Administrator name display');
    const hideSelect = document.createElement('select');
    hideSelect.className = 'textarea';
    hideSelect.innerHTML = '<option value="no">'+buyAdUiText('Скрыть имя (только 5-й уровень)','Hide name (level 5 only)')+'</option><option value="yes">'+buyAdUiText('Показывать имя','Show name')+'</option>';
    hideLabel.appendChild(hideSelect);
    body.append(targetLabel, reasonLabel, hideLabel);
    openModal(buyAdUiText('Кикнуть пользователя','Disconnect user'), body, [
      { text:buyAdUiText('Отмена','Cancel'), class:'btn btn--ghost', onClick:() => {} }, 
      { text:'Отключить', class:'btn btn--danger', onClick:() => {
        const identifier = target.value.trim();
        const why = reason.value.trim();
        const flag = hideSelect.value;
        runAdminCommand('/kick ' + identifier + (why ? ' ' + why : '') + ' ' + flag);
      }}
    ]);
    setTimeout(() => target.focus(), 0);
  }
  function confirmMassCommand(title, body, confirmText) {
    return new Promise(resolve => {
      let settled = false;
      const finish = value => { if (settled) return; settled = true; resolve(value); };
      openModal(title, body, [
        { text:'Отмена', class:'btn btn--ghost', onClick:() => finish(false) },
        { text:confirmText || 'Подтвердить', class:'btn btn--danger', onClick:() => finish(true) }
      ], { onClose:() => finish(false) });
    });
  }

  function renderUsersTable(rows, title, total = rows.length, truncated = false) {
    const root = document.createElement('div');
    root.className = 'stack-sm';
    const summary = document.createElement('div');
    summary.className = 'hint';
    summary.textContent = buyAdUiText('Записей: ','Records: ') + total + (truncated ? buyAdUiText(' (показана только первая часть списка)',' (only the first part of the list is shown)') : '');
    root.appendChild(summary);
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.textContent = buyAdUiText('Пользователи не найдены.','No users found.');
      root.appendChild(empty);
      openModal(title, root);
      return;
    }
    const wrap = document.createElement('div');
    wrap.className = 'users-table-selectable';
    wrap.style.overflowX = 'auto';
    wrap.style.maxWidth = '100%';
    wrap.style.borderRadius = '12px';
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.minWidth = '680px';
    table.style.borderCollapse = 'collapse';
    const headers = ['User Telegram ID','User Token','User Count of crystals','User Ads count','Session ID'];
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    headers.forEach(label => {
      const th = document.createElement('th');
      th.textContent = label;
      th.style.textAlign = 'left';
      th.style.padding = '10px 8px';
      th.style.borderBottom = '1px solid var(--border-color, #394155)';
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    rows.forEach(row => {
      const tr = document.createElement('tr');
      row.slice(0, 5).forEach(value => {
        const td = document.createElement('td');
        td.textContent = String(value == null ? '' : value);
        td.style.padding = '9px 8px';
        td.style.borderBottom = '1px solid var(--border-color, #30394d)';
        td.style.verticalAlign = 'top';
        td.style.overflowWrap = 'anywhere';
        td.style.userSelect = 'text';
        td.style.webkitUserSelect = 'text';
        tr.appendChild(td);
      });
      tbody.appendChild(tr);

      // Keep the 30-minute technical activity in its own full-width table row.
      if (Array.isArray(row.recentEvents) && row.recentEvents.length) {
        const eventsRow = document.createElement('tr');
        eventsRow.className = 'plist-recent-events-row';
        const eventsCell = document.createElement('td');
        eventsCell.colSpan = headers.length;
        eventsCell.style.padding = '10px 12px';
        eventsCell.style.borderBottom = '1px solid var(--border-color, #30394d)';
        eventsCell.style.whiteSpace = 'pre-line';
        eventsCell.style.overflowWrap = 'anywhere';
        eventsCell.style.background = 'var(--surface-secondary, rgba(127,127,127,.08))';
        eventsCell.textContent = 'События за последние 30 минут:\\n• ' + row.recentEvents.join('\\n• ');
        eventsRow.appendChild(eventsCell);
        tbody.appendChild(eventsRow);
      }
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    root.appendChild(wrap);
    openModal(title, root);
  }

  function renderSuspiciousUsersTable(rows, telemetryAvailable = true) {
    const root = document.createElement('div');
    root.className = 'stack-sm';
    const note = document.createElement('p');
    note.className = 'hint';
    note.textContent = buyAdUiText(
      'Показаны совпадения IP и все зарегистрированные технические события за последние 30 минут. Быстрые действия, нажатие Ctrl+Shift+I и совпадение IP не доказывают нарушение — проверяйте контекст вручную.',
      'IP matches and all recorded technical events from the last 30 minutes are shown. Fast actions, Ctrl+Shift+I, and shared IPs do not prove abuse; review the context manually.'
    );
    if (!telemetryAvailable) {
      note.textContent += buyAdUiText(
        ' Техническая таблица ещё не активирована: необходимо применить SQL-миграцию Supabase.',
        ' The technical events table is not active yet: apply the Supabase SQL migration.'
      );
    }
    root.appendChild(note);
    const wrap = document.createElement('div');
    wrap.className = 'users-table-selectable';
    wrap.style.overflowX = 'auto';
    wrap.style.maxWidth = '100%';
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.minWidth = '640px';
    table.style.borderCollapse = 'collapse';
    const headers = ['Telegram ID', 'Токен', 'IP-адрес', 'Подозрительность', 'Что подозрительно'];
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    headers.forEach(label => {
      const th = document.createElement('th');
      th.textContent = label;
      th.style.textAlign = 'left';
      th.style.padding = '10px 8px';
      th.style.borderBottom = '1px solid var(--border-color, #394155)';
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    rows.forEach(row => {
      const tr = document.createElement('tr');
      [row.telegramId, row.token, row.ipHash ? 'Хеш: ' + row.ipHash : '—', row.suspicion, Array.isArray(row.reasons) && row.reasons.length ? row.reasons.join('\n• ') : '—'].forEach((value, index) => {
        const td = document.createElement('td');
        td.textContent = String(value == null ? '' : value);
        td.style.padding = '9px 8px';
        td.style.borderBottom = '1px solid var(--border-color, #30394d)';
        td.style.verticalAlign = 'top';
        td.style.whiteSpace = index === 4 ? 'pre-line' : 'normal';
        td.style.minWidth = index === 4 ? '240px' : '';
        td.style.overflowWrap = 'anywhere';
        td.style.userSelect = 'text';
        td.style.webkitUserSelect = 'text';
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.textContent = buyAdUiText('Подозрительных совпадений не найдено.', 'No suspicious matches found.');
      root.appendChild(empty);
    } else {
      root.appendChild(wrap);
    }
    openModal('Подозрительные пользователи', root);
  }

  async function commandRunWithLoader(fn) {
    showPreloader();
    try { await fn(); }
    finally { hidePreloader(); }
  }
  async function runAdminCommandInternal(raw) {
    const text = String(raw || '').trim();
    if (!text) return;
    const parts = text.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\S+/g) || [];
    const unquote = value => {
      const token = String(value || '');
      if (token.length >= 2 && ((token[0] === '"' && token[token.length - 1] === '"') || (token[0] === "'" && token[token.length - 1] === "'"))) {
        return token.slice(1, -1).replace(/\\(["'\\])/g, '$1');
      }
      return token;
    };
    const command = unquote(parts[0] || '').toLowerCase();
    const args = parts.slice(1).map(unquote);
    const commandReason = (from, to) => args.slice(from, to).join(' ').replace(/\s+/g, ' ').trim();
    window.__buyAdCommandFailed = false;
    if (!Object.prototype.hasOwnProperty.call(commandSpecs, command)) {
      window.__buyAdCommandFailed = true;
      commandMessage('Неизвестная команда', 'Команда ' + command + ' не найдена.\nВведите одну из поддерживаемых команд, например /c или /stats.', true);
      return;
    }
    try {
      if (!getCurrentAdmin()) throw new Error('Команды доступны только администраторам.');
      // Не раскрываем формат, назначение или дополнительные подсказки команд,
      // которые недоступны текущему администратору.
      if (!commandAllowedForCurrentAdmin(command)) {
        window.__buyAdCommandFailed = true;
        commandMessage('Недостаточно прав', 'Эта команда недоступна с вашим текущим уровнем и разрешениями.', true);
        return;
      }
      if (command === '/all') {
        if (args.length) return commandError(command);
        renderAvailableCommandsDialog();
        return;
      }
      if (['/tcopy','/tdcopy','/icopy'].includes(command)) {
        if (args.length) return commandError(command);
        let value = '';
        if (command === '/tcopy') value = String(localStorage.getItem(LS.token) || '');
        if (command === '/tdcopy') value = String(tg?.initDataUnsafe?.user?.id || '');
        if (command === '/icopy') value = String(await getClientIp() || '');
        if (!value) throw new Error(command === '/tdcopy' ? 'Telegram ID недоступен в текущем сеансе.' : 'Не удалось определить нужное значение.');
        await copyTextCompat(value);
        commandMessage('Скопировано', command === '/tcopy' ? 'Ваш токен скопирован.' : command === '/tdcopy' ? 'Ваш Telegram ID скопирован.' : 'Ваш IP-адрес скопирован.');
        return;
      }
      const restrictionCommands = {
        '/fban': ['fban', true], '/unfban': ['fban', false],
        '/uclose': ['uclose', true], '/uopen': ['uclose', false],
        '/settings_block': ['settings_block', true], '/unsettings_block': ['settings_block', false],
        '/block_stats': ['block_stats', true], '/unblock_stats': ['block_stats', false],
        '/freeze_block': ['freeze_block', true], '/unfreeze_block': ['freeze_block', false],
        '/delete_block': ['delete_block', true], '/undelete_block': ['delete_block', false],
        '/ref_block': ['ref_block', true], '/unref_block': ['ref_block', false],
        '/user_joke': ['user_joke', true], '/user_unjoke': ['user_joke', false],
        '/user_cblock': ['user_cblock', true], '/user_cunblock': ['user_cblock', false]
      };
      if (restrictionCommands[command]) {
        if (args.length !== 1) return commandError(command);
        const target = String(args[0] || '').trim();
        if (!/^[0-9]+$/.test(target) && !/^[A-Za-z0-9_-]{8,64}$/.test(target)) throw new Error('Укажите корректный Telegram ID или токен пользователя.');
        const [type, enabled] = restrictionCommands[command];
        await commandRunWithLoader(async () => {
          const response = await window.BuyAdPrivateData.call('adminRestrictionCommand', { command: type, target, enabled });
          if (!response || response.ok !== true) throw new Error(response?.error || 'Приватный сервер не подтвердил ограничение.');
        });
        commandMessage(enabled ? 'Ограничение включено' : 'Ограничение снято', (enabled ? 'Для пользователя ' : 'Для пользователя ') + target + (enabled ? ' установлено ограничение: ' : ' снято ограничение: ') + type + '.');
        return;
      }

      if (command === '/user_unnotify') {
        if (args.length !== 1) return commandError(command);
        const target = String(args[0] || '').trim();
        if (!/^[0-9]+$/.test(target) && !/^[A-Za-z0-9_-]{8,64}$/.test(target)) throw new Error('Укажите корректный Telegram ID или токен пользователя.');
        await commandRunWithLoader(async () => {
          const response = await window.BuyAdPrivateData.call('adminUserNotifyCommand', { target, cancel: true });
          if (!response || response.ok !== true) throw new Error(response?.error || 'Сервер не подтвердил отмену уведомления.');
        });
        commandMessage('Уведомление отменено', 'Ожидающий запрос отменён для пользователя ' + target + '.');
        return;
      }
      if (command === '/user_notify') {
        if (args.length < 3) return commandError(command);
        const target = String(args[0] || '').trim();
        const hiddenFlag = String(args[args.length - 1] || '').toLowerCase();
        const message = args.slice(1, -1).join(' ').replace(/\s+/g, ' ').trim();
        if (!/^[0-9]+$/.test(target) && !/^[A-Za-z0-9_-]{8,64}$/.test(target)) throw new Error('Укажите корректный Telegram ID или токен пользователя.');
        if (!message || !['no','yes'].includes(hiddenFlag)) return commandError(command);
        await commandRunWithLoader(async () => {
          const response = await window.BuyAdPrivateData.call('adminUserNotifyCommand', {
            target, message, hideAdminName: hiddenFlag === 'no', adminName: getAdminDisplayName()
          });
          if (!response || response.ok !== true) throw new Error(response?.error || 'Сервер не подтвердил отправку уведомления.');
        });
        commandMessage('Уведомление отправлено', 'Пользователь: ' + target + '\nИмя администратора: ' + (hiddenFlag === 'no' ? 'Скрыто' : getAdminDisplayName()) + '\nПользователю показано поле для ответа и кнопка отправки.');
        return;
      }
      if (command === '/kick') {
        if (args.length < 2) return commandError(command);
        const identifier = String(args[0] || '').trim();
        const flag = String(args[args.length - 1] || '').toLowerCase();
        const reason = commandReason(1, -1) || 'Не указана';
        if (!identifier || !['no','yes'].includes(flag)) return commandError(command);
        if (!/^\d+$/.test(identifier) && !/^[A-Za-z0-9_-]{8,64}$/.test(identifier)) throw new Error('Укажите корректный Telegram ID или токен пользователя.');
        if (Number(getCurrentAdmin()?.admin_level || 0) < 2 || !adminHasPermission('kickUser')) throw new Error('Кикать пользователей могут только администраторы 2-го уровня и выше.');
        const hidden = flag === 'no';
        if (hidden && (!adminHasPermission('hideNameOnBan') || Number(getCurrentAdmin()?.admin_level) !== 5)) throw new Error('Скрывать имя при кике может только администратор 5-го уровня с соответствующим правом.');
        await commandRunWithLoader(async () => {
          const result = await kickGasRequest('kick', { target:identifier, reason, hideAdminName:hidden, adminToken:String(localStorage.getItem(LS.token) || '') });
          if (result.kicked !== true) throw new Error('GAS не подтвердил отключение пользователя.');
        });
        commandMessage('Пользователь отключён', 'Пользователь: ' + identifier + '\nПричина: ' + reason + '\nАдмин: ' + (hidden ? 'Скрыто' : getAdminDisplayName()) + '.');
        return;
      }
      if (command === '/kick_all') {
        if (args.length < 2) return commandError(command);
        if (Number(getCurrentAdmin()?.admin_level || 0) < 2 || !adminHasPermission('kickUser')) throw new Error('Отключать всех пользователей могут администраторы 2-го уровня и выше.');
        const flag = String(args[args.length - 1] || '').toLowerCase();
        const reason = commandReason(0, -1) || 'Не указана';
        if (!['no','yes'].includes(flag)) return commandError(command);
        const hidden = flag === 'no';
        if (hidden && (!adminHasPermission('hideNameOnBan') || Number(getCurrentAdmin()?.admin_level) !== 5)) throw new Error('Скрывать имя может только администратор 5-го уровня с соответствующим правом.');
        const confirmed = await confirmMassCommand('Отключить всех пользователей?', 'Будут отключены все пользователи из архива аккаунтов, включая ваш аккаунт.', 'Отключить всех', true);
        if (!confirmed) { commandMessage('Отменено', 'Массовое отключение отменено.'); return; }
        let kickedCount = 0;
        await commandRunWithLoader(async () => {
          const result = await kickGasRequest('kickAll', { reason, hideAdminName:hidden, adminToken:String(localStorage.getItem(LS.token) || '') });
          if (result.kicked !== true) throw new Error('GAS не подтвердил массовое отключение.');
          kickedCount = Number(result.kickedCount || 0);
        });
        commandMessage('Пользователи отключены', 'Отключено аккаунтов: ' + kickedCount + '.\\nПричина: ' + reason + '\\nАдмин: ' + (hidden ? 'Скрыто' : getAdminDisplayName()) + '.');
        return;
      }
      if (command === '/reload' || command === '/reload_time') {
        const scheduled = command === '/reload_time';
        if (args.length !== (scheduled ? 3 : 1)) return commandError(command);
        if (Number(getCurrentAdmin()?.admin_level || 0) < 4 || !adminHasPermission('kickUser')) throw new Error('Перезапускать приложения могут только администраторы 4-го уровня и выше с соответствующим разрешением.');
        const identifier = args[0].trim();
        let targetType = 'token';
        if (/^\\d+$/.test(identifier)) targetType = 'telegram';
        else if (isIpAddressValue(identifier)) targetType = 'ip';
        else if (!/^[A-Za-z0-9_-]{8,64}$/.test(identifier)) throw new Error('Укажите Telegram ID, токен или корректный IP-адрес.');
        let minutes = 0, seconds = 5;
        if (scheduled) {
          minutes = Number(args[1]); seconds = Number(args[2]);
          if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440 || !Number.isInteger(seconds) || seconds < 1 || seconds > 300) return commandError(command, 'Минуты: от 1 до 1440. Длительность перезапуска: от 1 до 300 секунд.');
        }
        await commandRunWithLoader(async () => {
          const result = await kickGasRequest('createReload', { targetType, target:identifier, scheduledAt:Date.now() + minutes * 60000, durationSeconds:seconds, adminToken:String(localStorage.getItem(LS.token) || '') });
          if (result.created !== true) throw new Error('GAS не подтвердил создание перезапуска.');
        });
        const reloadLang = localStorage.getItem(LS.lang) || 'ru';
        const reloadText = i18n[reloadLang] || i18n.ru;
        commandMessage(
          scheduled ? reloadText.reloadScheduledTitle : reloadText.reloadStartedTitle,
          scheduled
            ? (reloadText.reloadScheduledDescription || '').replace('{minutes}', String(minutes)).replace('{seconds}', String(seconds))
            : reloadText.reloadStartedDescription
        );
        return;
      }
      if (command === '/reload_all' || command === '/reload_all_time') {
        const scheduled = command === '/reload_all_time';
        if (args.length !== (scheduled ? 2 : 0)) return commandError(command);
        if (Number(getCurrentAdmin()?.admin_level || 0) < 4 || !adminHasPermission('kickUser')) throw new Error('Перезапускать приложение могут только администраторы 4-го уровня и выше с соответствующим разрешением.');
        let minutes = 0, seconds = 5;
        if (scheduled) {
          minutes = Number(args[0]); seconds = Number(args[1]);
          if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440 || !Number.isInteger(seconds) || seconds < 1 || seconds > 300) return commandError(command, 'Минуты: от 1 до 1440. Длительность перезапуска: от 1 до 300 секунд.');
        }
        const reloadLang = localStorage.getItem(LS.lang) || 'ru';
        const reloadText = i18n[reloadLang] || i18n.ru;
        const confirmTitle = scheduled ? reloadText.reloadAllConfirmTitleScheduled : reloadText.reloadAllConfirmTitleNow;
        const confirmText = scheduled
          ? (reloadText.reloadAllConfirmTextScheduled || '').replace('{minutes}', String(minutes)).replace('{seconds}', String(seconds))
          : reloadText.reloadAllConfirmTextNow;
        const confirmed = await confirmMassCommand(confirmTitle, confirmText, scheduled ? reloadText.reloadAllConfirmButtonScheduled : reloadText.reloadAllConfirmButtonNow, true);
        if (!confirmed) { commandMessage(reloadText.reloadCancelTitle, reloadText.reloadAllCancelText); return; }
        await commandRunWithLoader(async () => {
          const result = await kickGasRequest('createReload', { targetType:'all', scheduledAt:Date.now() + minutes * 60000, durationSeconds:seconds, adminToken:String(localStorage.getItem(LS.token) || '') });
          if (result.created !== true) throw new Error('GAS не подтвердил создание перезапуска.');
        });
        commandMessage(
          scheduled ? reloadText.reloadScheduledTitle : reloadText.reloadStartedTitle,
          scheduled
            ? (reloadText.reloadAllScheduledDescription || '').replace('{minutes}', String(minutes)).replace('{seconds}', String(seconds))
            : reloadText.reloadAllStartedDescription
        );
        return;
      }
      if (command === '/chat_off') {
        localStorage.setItem(commandKey(), 'false');
        syncAdminCommandChat();
        commandMessage('Чат отключён', 'Поле команд убрано из главного меню. Включить его снова можно в меню админов → Другое.');
        return;
      }
      if (command === '/c' || command === '/relist') {
        if (args.length) return commandError(command, 'Эта команда не принимает аргументы.');
        const action = command === '/c' ? 'reviewAds' : 'viewRestricted';
        if (!requireCommandPermission(action)) return;
        const button = $(command === '/c' ? 'admin-check' : 'admin-restricted');
        if (!button || button.hidden) throw new Error('Соответствующий раздел недоступен для вашего уровня прав.');
        button.click();
        return;
      }
      if (command === '/add_admin') {
        if (args.length !== 3) return commandError(command);
        if (!canManageAdminRegistry()) throw new Error('Добавлять администраторов может только главный администратор 5-го уровня.');
        const name = args[0].replace(/_/g, ' ').trim(), token = args[1].trim(), level = Number(args[2]);
        if (!name || !token || !Number.isInteger(level) || level < 1 || level > 5) return commandError(command, 'Проверьте имя, токен и уровень от 1 до 5.');
        if (ADMINS.some(item => String(item.admin_token) === token)) throw new Error('Такой токен уже используется.');
        await commandRunWithLoader(() => persistAdminRegistry([...ADMINS, { admin_name:name, admin_token:token, admin_level:level, permissions:getDefaultAdminPermissions(level), custom_permissions:true }], 'Add administrator using command chat'));
        commandMessage('Администратор добавлен', 'Администратор «' + name + '» добавлен на ' + level + '-й уровень. Перезапустите приложение, чтобы применить изменения.');
        return;
      }
      if (command === '/change_admin') {
        if (args.length !== 2) return commandError(command);
        if (!canManageAdminRegistry()) throw new Error('Изменять администраторов может только главный администратор 5-го уровня.');
        const target = findAdminByNameOrToken(args[0]), level = Number(args[1]);
        if (!target) throw new Error('Администратор с таким именем или токеном не найден.');
        if (target.admin_token === getBaseAdminByToken()?.admin_token) throw new Error('Нельзя изменить уровень текущего главного администратора.');
        if (!Number.isInteger(level) || level < 1 || level > 5) return commandError(command, 'Уровень должен быть от 1 до 5.');
        const next = ADMINS.map(item => item.admin_token === target.admin_token ? { ...item, admin_level:level, permissions:getDefaultAdminPermissions(level), custom_permissions:true } : item);
        await commandRunWithLoader(() => persistAdminRegistry(next, 'Change administrator level using command chat'));
        commandMessage('Права изменены', 'Уровень администратора «' + target.admin_name + '» изменён на ' + level + '. Перезапустите приложение.');
        return;
      }
      if (command === '/delete_admin') {
        if (args.length !== 1) return commandError(command);
        if (!canManageAdminRegistry()) throw new Error('Удалять администраторов может только главный администратор 5-го уровня.');
        const target = findAdminByNameOrToken(args[0]);
        if (!target) throw new Error('Администратор с таким именем или токеном не найден.');
        if (target.admin_token === getBaseAdminByToken()?.admin_token) throw new Error('Нельзя удалить текущего главного администратора.');
        if (ADMINS.length <= 1) throw new Error('В реестре должен остаться хотя бы один администратор.');
        await commandRunWithLoader(() => persistAdminRegistry(ADMINS.filter(item => item.admin_token !== target.admin_token), 'Delete administrator using command chat'));
        commandMessage('Администратор удалён', 'Администратор «' + target.admin_name + '» удалён. Перезапустите приложение.');
        return;
      }
      if (['/tban','/sban','/tg_ban'].includes(command)) {
        if (args.length < 4) return commandError(command);
        const identifier = args[0], flag = args[args.length-1], days = commandDuration(args[args.length-2]);
        const reason = commandReason(1, -2);
        if (!reason) return commandError(command, 'Укажите причину блокировки.');
        const hidden = commandHideName(flag);
        const action = command === '/tban' ? 'banToken' : command === '/sban' ? 'banIp' : 'banTelegramId';
        if (command === '/sban' && !isIpAddressValue(identifier)) throw new Error('Укажите корректный IPv4 или IPv6 адрес.');
        if (command === '/tg_ban' && !/^\d+$/.test(identifier)) throw new Error('Telegram ID должен содержать только цифры.');
        if (!requireCommandPermission(action, identifier)) return;
        const arrayName = command === '/tban' ? 'BanForever' : command === '/sban' ? 'BlockedUsersIPadresses' : 'BlockedUsersTelegramID';
        const expiry = commandExpiry(days);
        await commandRunWithLoader(async () => {
          await updateVariable(arrayName, { value:identifier, reason, adminName:hidden ? '' : getAdminDisplayName(), adminNameHidden:hidden, durationDays:days, issuedAt:new Date().toISOString(), expiresAt:expiry });
          const actionName = command === '/tban' ? 'banToken' : command === '/sban' ? 'banIp' : 'banTelegramId';
          recordAdminAction(commandTargetIsAdmin(identifier) ? 'banAdmin' : actionName);
          if (command === '/sban') window.BuyAdWarnings?.recordAdminAction('ip_banned', { targetIp:identifier, reason, durationDays:days, expiresAt:expiry });
          else window.BuyAdWarnings?.recordPunishmentIssued('account_ban', identifier, reason, days, expiry);
        });
        commandMessage('Блокировка выдана', 'Идентификатор: ' + identifier + '\nПричина: ' + reason + '\nСрок: ' + (days == null ? 'навсегда' : days + ' дн.') + '\nИмя администратора: ' + (hidden ? 'скрыто' : 'отображается'));
        return;
      }
      if (['/untban','/unsban','/untg_ban'].includes(command)) {
        if (args.length !== 1) return commandError(command);
        const identifier = args[0];
        const action = command === '/untban' ? 'unbanToken' : command === '/unsban' ? 'unbanIp' : 'unbanTelegramId';
        if (command === '/unsban' && !isIpAddressValue(identifier)) throw new Error('Укажите корректный IPv4 или IPv6 адрес.');
        if (command === '/untg_ban' && !/^\d+$/.test(identifier)) throw new Error('Telegram ID должен содержать только цифры.');
        if (!requireCommandPermission(action, identifier)) return;
        const actionName = command === '/untban' ? 'UnBanForever' : command === '/unsban' ? 'UnBlockedUsersIPadresses' : 'UnBlockedUsersTelegramID';
        await commandRunWithLoader(async () => {
          await updateVariable(actionName, identifier);
          recordAdminAction(command === '/unsban' ? 'banIp' : commandTargetIsAdmin(identifier) ? 'unbanAdmin' : command === '/untg_ban' ? 'unbanTelegramId' : 'unbanToken');
          window.BuyAdWarnings?.recordPunishmentRemoved(command === '/unsban' ? 'ip_ban' : 'account_ban', identifier);
        });
        commandMessage('Блокировка снята', 'Ограничение для ' + identifier + ' снято.');
        return;
      }
      if (command === '/cblock' || command === '/uncblock') {
        const min = command === '/cblock' ? 5 : 2;
        if (command === '/cblock' ? args.length < min : args.length !== min) return commandError(command);
        const typeCode = args[0], type = ({'1':'token','2':'telegramId','3':'ip'})[typeCode], identifier = args[1];
        if (!type) throw new Error('Тип идентификатора должен быть 1, 2 или 3.');
        if (type === 'ip' && !isIpAddressValue(identifier)) throw new Error('Укажите корректный IPv4 или IPv6 адрес.');
        if (type === 'telegramId' && !/^\d+$/.test(identifier)) throw new Error('Telegram ID должен содержать только цифры.');
        if (!requireCommandPermission(command === '/cblock' ? 'restrictAds' : 'unrestrictAds', identifier)) return;
        if (command === '/cblock') {
          const flag = args[args.length-1], days = commandDuration(args[args.length-2]), reason = commandReason(2, -2);
          if (!reason) return commandError(command, 'Укажите причину ограничения.');
          const hidden = commandHideName(flag), expiry = commandExpiry(days);
          const entry = { type, value:identifier, reason, adminName:hidden ? '' : getAdminDisplayName(), adminNameHidden:hidden, durationDays:days, issuedAt:new Date().toISOString(), expiresAt:expiry };
          await commandRunWithLoader(async () => {
            const current = runtimeArray('BlockCreateAds', []).filter(item => !(inferCreateRestrictionType(item) === type && punishmentEntryValue(item) === identifier));
            await updateVariable('BlockCreateAds', [...current, entry]);
            recordAdminAction(commandTargetIsAdmin(identifier) ? 'banAdmin' : 'restrictAds');
            window.BuyAdWarnings?.recordPunishmentIssued('ads_restriction', identifier, reason, days, expiry);
          });
          commandMessage('Ограничение выдано', 'Пользователь: ' + identifier + '\nТип: ' + type + '\nПричина: ' + reason + '\nСрок: ' + (days == null ? 'навсегда' : days + ' дн.') + '\nИмя администратора: ' + (hidden ? 'скрыто' : 'отображается'));
        } else {
          await commandRunWithLoader(async () => {
            await updateVariable('UnBlockCreateAds', [{ type, value:identifier }]);
            recordAdminAction(commandTargetIsAdmin(identifier) ? 'unbanAdmin' : 'unrestrictAds');
            if (type === 'ip') window.BuyAdWarnings?.recordAdminAction('punishment_removed', { targetIp:identifier, punishment:'ads_restriction' });
            else window.BuyAdWarnings?.recordPunishmentRemoved('ads_restriction', identifier);
          });
          commandMessage('Ограничение снято', 'Запрет создания и редактирования рекламы для ' + identifier + ' снят.');
        }
        return;
      }
      if (['/cban','/rban','/payments','/referals','/close_app','/gases'].includes(command)) {
        if (args.length !== 1 || !['1','2'].includes(args[0])) return commandError(command);
        if (!requireCommandPermission('globalCreateToggle')) return;
        const enabled = args[0] === '2';
        const operations = {
          '/cban': enabled ? ['UndisableCreateAds2','enabled'] : ['disableCreateAds2','disabled'],
          '/rban': enabled ? ['UndisableEditingAds','enabled'] : ['disableEditingAds','disabled'],
          '/payments': enabled ? ['UnPurchases2','enabled'] : ['Purchases2','no'],
          '/close_app': enabled ? ['UnCloseApp','not_closed'] : ['CloseApp','closed'],
          '/gases': enabled ? ['UnGASESES','true'] : ['GASESES','no']
        };
        if (command === '/referals') {
          if (Number(getCurrentAdmin()?.admin_level || 0) < 4) throw new Error('Управлять реферальной системой могут администраторы 4-го и 5-го уровня.');
          if (typeof window.BuyAdReferralSetGlobalEnabled !== 'function') throw new Error('Модуль реферальной системы не загружен.');
          await commandRunWithLoader(async () => {
            const result = await window.BuyAdReferralSetGlobalEnabled(enabled);
            if (result?.systemEnabled !== enabled) throw new Error('Сервер не подтвердил изменение реферальной системы.');
          });
        } else {
          const [action,value] = operations[command];
          await commandRunWithLoader(() => updateVariable(action,value));
        }
        recordAdminAction('globalCreateToggle');
        commandMessage('Настройка обновлена', command + ': ' + (enabled ? 'включено / открыто' : 'отключено / закрыто') + '.');
        return;
      }
      if (command === '/plist') {
        if (args.length !== 0) return commandError(command);
        if (Number(getCurrentAdmin()?.admin_level || 0) !== 5) throw new Error('Команда /plist доступна только главному администратору 5-го уровня.');
        if (!adminGuard('viewOwnIp')) { window.__buyAdCommandFailed = true; return; }
        if (typeof window.BuyAdIpHistory?.listSuspicious !== 'function') throw new Error('Модуль истории IP не загружен.');
        let suspicious = [], users = [], telemetryAvailable = true;
        await commandRunWithLoader(async () => {
          const data = await window.BuyAdIpHistory.listSuspicious();
          suspicious = Array.isArray(data.results) ? data.results : [];
          telemetryAvailable = data.telemetryAvailable !== false;
          const userData = await kickGasRequest('getUsers', { query:'', adminToken:String(localStorage.getItem(LS.token) || '') });
          users = Array.isArray(userData.rows) ? userData.rows : [];
        });
        const tokensById = new Map();
        users.forEach(row => {
          const id = String(row?.[0] || '').trim(), token = String(row?.[1] || '').trim();
          if (!id || !token) return;
          if (!tokensById.has(id)) tokensById.set(id, []);
          if (!tokensById.get(id).includes(token)) tokensById.get(id).push(token);
        });
        renderSuspiciousUsersTable(suspicious.map(item => ({
          telegramId: String(item.telegramId || ''),
          token: (tokensById.get(String(item.telegramId || '')) || []).join(', ') || '—',
          ipHash: String(item.ipHash || ''),
          suspicion: String(item.suspicion || ''),
          reasons: Array.isArray(item.reasons) ? item.reasons.map(reason => String(reason || '')) : [],
          recentEvents: Array.isArray(item.recentEvents) ? item.recentEvents.map(event => String(event || '')) : []
        })), telemetryAvailable);
        return;
      }
      if (command === '/search_ip') {
        if (args.length !== 1) return commandError(command);
        if (Number(getCurrentAdmin()?.admin_level || 0) !== 5) throw new Error('Поиск истории IP доступен только администратору 5-го уровня.');
        if (!isIpAddressValue(args[0])) throw new Error('Укажите корректный IPv4 или IPv6 адрес.');
        if (!adminGuard('viewOwnIp')) { window.__buyAdCommandFailed = true; return; }
        const input = $('ip-history-search-input'), button = $('ip-history-search-submit');
        if (!input || !button) throw new Error('Экран поиска IP не загружен.');
        input.value = args[0]; $('admin-search-ip-history')?.click(); button.click();
        return;
      }
      if (command === '/warn') {
        if (Number(getCurrentAdmin()?.admin_level || 0) < 2) throw new Error('Выдавать предупреждения могут администраторы 2-го уровня и выше.');
        if (args.length < 4) return commandError(command);
        const target = args[0], flag = args[args.length-1], amount = Number(args[args.length-2]), reason = commandReason(1, -2);
        if (!reason || !Number.isInteger(amount) || amount < 1 || amount > 3) return commandError(command, 'Количество предупреждений должно быть от 1 до 3, а причина не должна быть пустой.');
        if (!['no','yes'].includes(flag.toLowerCase())) return commandError(command);
        const hidden = flag.toLowerCase() === 'no';
        if (hidden && (!adminHasPermission('hideNameOnBan') || Number(getCurrentAdmin()?.admin_level) !== 5)) throw new Error('Скрывать имя может только администратор 5-го уровня с соответствующим правом.');
        if (typeof window.BuyAdWarnings?.issueWarning !== 'function') throw new Error('Модуль предупреждений не готов. Повторите попытку позже.');
        const hideKey = 'buyAdHideWarningIssuerName', oldValue = localStorage.getItem(hideKey);
        localStorage.setItem(hideKey, hidden ? 'true' : 'false');
        let result;
        try { result = await window.BuyAdWarnings.issueWarning(target, reason, amount); }
        finally { if (oldValue == null) localStorage.removeItem(hideKey); else localStorage.setItem(hideKey, oldValue); }
        if (result?.error) throw new Error(result.error);
        commandMessage('Предупреждение выдано', result?.message || 'Предупреждение сохранено.');
        return;
      }
      if (command === '/unwarn') {
        if (Number(getCurrentAdmin()?.admin_level || 0) < 2) throw new Error('Снимать предупреждения могут администраторы 2-го уровня и выше.');
        if (args.length !== 1) return commandError(command);
        if (typeof window.BuyAdWarnings?.removeWarnings !== 'function') throw new Error('Модуль предупреждений не готов. Повторите попытку позже.');
        const result = await window.BuyAdWarnings.removeWarnings(args[0]);
        if (result?.error) throw new Error(result.error);
        commandMessage('Предупреждения сняты', result?.message || 'Предупреждения сняты.');
        return;
      }

      if (command === '/users' || command === '/user') {
        if (command === '/users' ? args.length !== 0 : args.length !== 1) return commandError(command);
        const query = command === '/user' ? String(args[0] || '').trim() : '';
        if (query && !/^\\d+$/.test(query) && !/^[A-Za-z0-9_-]{8,120}$/.test(query)) {
          throw new Error('Укажите корректный Telegram ID или токен пользователя.');
        }
        let result;
        await commandRunWithLoader(async () => {
          result = await kickGasRequest(command === '/users' ? 'getUsers' : 'getUser', { query, adminToken:String(localStorage.getItem(LS.token) || '') });
        });
        const rows = Array.isArray(result.rows) ? result.rows : [];
        renderUsersTable(rows, command === '/users' ? 'Пользователи' : 'Данные пользователя', Number(result.total || rows.length), result.truncated === true);
        return;
      }

      if (command === '/t_notify') {
        if (Number(getCurrentAdmin()?.admin_level || 0) < 5) throw new Error('Команда /t_notify доступна только главному администратору 5-го уровня.');
        if (args.length < 3) return commandError(command);
        const visibility=String(args[args.length-1]).toLowerCase(), duration=Number(args[args.length-2]);
        let targetType='all',target='',messageParts=args.slice(0,-2);
        if(args.length>=4&&(/^\\d+$/.test(args[0])||/^[A-Za-z0-9_-]{8,120}$/.test(args[0]))){target=args[0];targetType=/^\\d+$/.test(target)?'telegram':'token';messageParts=args.slice(1,-2);}
        const message=messageParts.join(' ').trim();
        if(!message)return commandError(command,'Укажите текст уведомления.');
        if(!Number.isInteger(duration)||duration<1||duration>86400)throw new Error('Время показа должно быть целым числом от 1 до 86400 секунд.');
        if(!['no','yes'].includes(visibility))throw new Error('Последний параметр должен быть no или yes.');
        await commandRunWithLoader(async()=>{
          const result=await kickGasRequest('createNotification',{targetType,target,message,durationSeconds:duration,showChief:visibility==='yes',adminToken:String(localStorage.getItem(LS.token)||'')});
          if(result.created!==true)throw new Error('Сервер не подтвердил отправку уведомления.');
        });
        commandMessage('Уведомление отправлено',(targetType==='all'?'Получатели: все активные пользователи':'Получатель: '+target)+'\\nОтправитель: '+(visibility==='yes'?'Главный администратор':'Администрация')+'\\nПоказывать: '+duration+' сек.\\n\\n'+message);
        return;
      }
      if (command === '/app') {
        if (args.length !== 6 || args.some(value => !['1','2'].includes(value))) {
          return commandError(command, 'Нужно указать ровно шесть значений: создание, редактирование, платежи, рефералы, доступ к приложению, GAS. Для каждого: 1 — выключить/закрыть, 2 — включить/открыть.');
        }
        if (Number(getCurrentAdmin()?.admin_level || 0) < 4) {
          throw new Error('Команда /app доступна только администраторам 4-го и 5-го уровня.');
        }
        const [create, edit, payments, referrals, appOpen, gases] = args.map(value => value === '2');
        const operations = [
          [create ? 'UndisableCreateAds2' : 'disableCreateAds2', create ? 'enabled' : 'disabled'],
          [edit ? 'UndisableEditingAds' : 'disableEditingAds', edit ? 'enabled' : 'disabled'],
          [payments ? 'UnPurchases2' : 'Purchases2', payments ? 'enabled' : 'no']
        ];
        await commandRunWithLoader(async () => {
          // Apply the GAS toggle last so it cannot interrupt the remaining settings updates.
          for (const [action, value] of operations) await updateVariable(action, value, true);
          if (typeof window.BuyAdReferralSetGlobalEnabled !== 'function') {
            throw new Error('Модуль реферальной системы не загружен; остальные настройки уже могли сохраниться.');
          }
          const referralResult = await window.BuyAdReferralSetGlobalEnabled(referrals);
          if (referralResult?.systemEnabled !== referrals) throw new Error('Сервер не подтвердил настройку реферальной системы.');
          await updateVariable(appOpen ? 'UnCloseApp' : 'CloseApp', appOpen ? 'not_closed' : 'closed', true);
          await updateVariable(gases ? 'UnGASESES' : 'GASESES', gases ? 'true' : 'no', true);
        });
        recordAdminAction('globalCreateToggle');
        commandMessage('Настройки приложения обновлены',
          'Создание рекламы: ' + (create ? 'включено' : 'отключено') + '\n' +
          'Редактирование рекламы: ' + (edit ? 'включено' : 'отключено') + '\n' +
          'Платежи: ' + (payments ? 'включены' : 'отключены') + '\n' +
          'Реферальная система: ' + (referrals ? 'включена' : 'отключена') + '\n' +
          'Приложение: ' + (appOpen ? 'открыто' : 'закрыто') + '\n' +
          'Обращения к GAS: ' + (gases ? 'включены' : 'отключены'));
        return;
      }

      if (command === '/stats') {
        if (args.length !== 1) return commandError(command);
        if (!adminHasPermission('viewUserStatistics')) throw new Error('Просмотр статистики доступен администраторам с соответствующим правом.');
        const input = $('user-statistics-query'), button = $('user-statistics-search');
        if (!input || !button) throw new Error('Раздел статистики ещё не загружен.');
        input.value = args[0]; $('admin-user-statistics')?.click(); button.click();
        return;
      }
      if (command === '/alist') {
        if (args.length !== 1) return commandError(command);
        if (!adminHasPermission('viewUserStatistics')) throw new Error('Просмотр списка наказаний доступен администраторам с соответствующим правом.');
        const result = await window.BuyAdUserStatistics?.getPunishmentHistoryByIdentifier?.(args[0]);
        if (!result) throw new Error('Профиль пользователя не найден в статистике. Проверьте Telegram ID или токен.');
        const labels = {
          account_ban: 'Блокировка аккаунта',
          telegram_ban: 'Блокировка по Telegram ID',
          ip_ban: 'Блокировка по IP',
          ads_restriction: 'Запрет создания/редактирования рекламы',
          warning: 'Предупреждение'
        };
        const rows = Array.isArray(result.punishments) ? result.punishments : [];
        const history = document.createElement('div');
        history.className = 'stack-sm';
        const formatHistoryDate = value => {
          if (!value) return buyAdUiText('Не зафиксирована','Not recorded');
          const date = new Date(value);
          if (!Number.isFinite(date.getTime())) return buyAdUiText('Не зафиксирована','Not recorded');
          return new Intl.DateTimeFormat('ru-RU', {
            timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit',
            day: '2-digit', hour: '2-digit', minute: '2-digit',
            second: '2-digit', hourCycle: 'h23'
          }).format(date);
        };
        const addHistoryField = (card, label, value) => {
          const field = document.createElement('div');
          field.className = 'field';
          field.style.marginBottom = '10px';
          const caption = document.createElement('div');
          caption.className = 'field__label';
          caption.textContent = label;
          const text = document.createElement('div');
          text.className = 'rules__text';
          text.textContent = value == null || value === '' ? '—' : String(value);
          field.append(caption, text);
          card.appendChild(field);
        };
        if (rows.length) {
          rows.forEach((item, index) => {
            const card = document.createElement('article');
            card.className = 'card punishment-history-entry';
            card.style.marginTop = '8px';
            const heading = document.createElement('div');
            heading.className = 'card__title';
            heading.textContent = '№' + (index + 1) + ' · ' + (labels[item.kind] || buyAdUiText('Наказание','Punishment'));
            card.appendChild(heading);
            const issued = document.createElement('div');
            issued.className = 'punishment-history-date';
            issued.textContent = formatHistoryDate(item.issuedAt);
            issued.setAttribute('aria-label', 'Дата и время выдачи по Москве');
            card.appendChild(issued);
            addHistoryField(card, 'Причина', item.reason || 'Не указана');
            addHistoryField(card, 'Администратор', item.adminNameHidden ? 'Скрыто' : item.adminName || 'Не указан');
            if (item.expiresAt) addHistoryField(card, 'Действует до (МСК)', formatHistoryDate(item.expiresAt));
            if (item.removedAt) addHistoryField(card, 'Снято (МСК)', formatHistoryDate(item.removedAt));
            history.appendChild(card);
          });
        } else {
          const empty = document.createElement('div');
          empty.className = 'hint';
          empty.textContent = buyAdUiText('За последние два месяца наказаний с зафиксированной датой нет.','No punishments with recorded dates in the last two months.');
          history.appendChild(empty);
        }
        const status = $('main-admin-command-status');
        if (status) {
          status.hidden = false;
          status.style.color = '';
          status.textContent = rows.length ? buyAdUiText('Найдено наказаний: ','Punishments found: ') + rows.length : buyAdUiText('Наказаний за выбранный период нет.','No punishments for the selected period.');
        }
        openModal(buyAdUiText('Список наказаний','Punishment list'), history);
        return;
      }
    } catch (error) {
      window.__buyAdCommandFailed = true;
      commandMessage('Команда не выполнена', error?.message || 'Не удалось выполнить команду.', true);
    }
  }
  let adminCommandInFlight = false;
  async function runAdminCommand(raw) {
    // Ignore duplicate taps/Enter presses while the previous command is still running.
    if (adminCommandInFlight) return;
    adminCommandInFlight = true;
    const sendButton = $('main-admin-command-send');
    if (sendButton) sendButton.disabled = true;
    try {
      return await runAdminCommandInternal(raw);
    } finally {
      adminCommandInFlight = false;
      if (sendButton) sendButton.disabled = false;
    }
  }
  function commandEditDistance(left, right) {
    const a = String(left || ''), b = String(right || '');
    let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
    for (let i = 1; i <= a.length; i++) {
      const current = [i];
      for (let j = 1; j <= b.length; j++) {
        current[j] = Math.min(
          current[j - 1] + 1,
          previous[j] + 1,
          previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
      previous = current;
    }
    return previous[b.length];
  }
  function getSimilarAdminCommands(query) {
    const needle = String(query || '').toLowerCase();
    if (!needle || needle === '/') return [];
    const search = needle.replace(/^\//, '');
    const commands = Object.keys(commandSpecs).filter(command => commandAllowedForCurrentAdmin(command));
    const ranked = commands.map(command => {
      const name = command.slice(1);
      const distance = commandEditDistance(search, name);
      let score = 0;
      // Точное совпадение ставим первым, но не скрываем родственные команды.
      if (command === needle) score = 2000;
      else if (command.startsWith(needle)) score = 1500 - command.length;
      else if (command.includes(needle) || name.includes(search)) score = 1100 - Math.abs(name.length - search.length);
      else if (name.startsWith(search) || search.startsWith(name)) score = 900 - distance;
      else if (distance <= Math.max(1, Math.floor(Math.max(search.length, name.length) * 0.4))) score = 500 - distance * 10;
      return { command, score, distance };
    }).filter(item => item.score > 0);
    ranked.sort((a, b) => b.score - a.score || a.distance - b.distance || a.command.localeCompare(b.command));
    return ranked.map(item => item.command);
  }
  function renderAdminCommandHints() {
    const input = $('main-admin-command-input');
    const hints = $('main-admin-command-hints');
    const structureBox = $('main-admin-command-structure');
    if (!input || !hints || !structureBox) return;
    const raw = String(input.value || '').trim();
    hints.innerHTML = '';
    const first = raw.startsWith('/') ? raw.split(/\s+/)[0].toLowerCase() : '';
    const knownExact = !!first && Object.prototype.hasOwnProperty.call(commandSpecs, first);
    const exactAllowed = knownExact && commandAllowedForCurrentAdmin(first);
    structureBox.hidden = !exactAllowed;
    structureBox.textContent = exactAllowed ? commandDescription(commandSpecs[first]).structure : '';
    if (!first || (knownExact && !exactAllowed)) { hints.hidden = true; return; }
    // Показываем все доступные совпадения: префиксные, содержащие запрос
    // и близкие по написанию команды. Искусственного лимита в 8 пунктов нет.
    const matches = getSimilarAdminCommands(first);
    matches.forEach(command => {
      const details = commandDescription(commandSpecs[command], command);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'command-hint-item';
      const name = document.createElement('span');
      name.className = 'command-hint-name';
      name.textContent = command;
      const description = document.createElement('span');
      description.className = 'command-hint-description';
      description.textContent = details.description;
      item.append(name, description);
      item.addEventListener('click', () => {
        input.value = command + ' ';
        input.focus();
        renderAdminCommandHints();
      });
      hints.appendChild(item);
    });
    hints.hidden = matches.length === 0;
  }
  function syncAdminCommandChat() {
    const admin = getCurrentAdmin();
    const toggle = $('admin-main-command-toggle');
    const row = $('admin-main-command-toggle-row');
    const card = $('main-admin-command-card');
    const enabled = !!admin && enabledForCurrentAdmin();
    if (toggle) toggle.checked = enabled;
    if (row) row.hidden = !admin || Number(admin.admin_level) < 1;
    const heading = document.querySelector('.admin-main-command-heading');
    if (heading) heading.hidden = !admin || Number(admin.admin_level) < 1;
    const kickButton = $('admin-kick-user');
    const commandsButton = $('admin-available-commands');
    if (kickButton) kickButton.hidden = !admin || Number(admin.admin_level) < 2 || !adminHasPermission('kickUser');
    if (commandsButton) commandsButton.hidden = !admin || Number(admin.admin_level) < 1;
    if (card) card.hidden = !enabled;
  }
  function installAdminCommandChat() {
    const toggle = $('admin-main-command-toggle');
    const input = $('main-admin-command-input');
    const send = $('main-admin-command-send');
    renderAdminCommandHints();
    input?.addEventListener('input', renderAdminCommandHints);
    input?.addEventListener('focus', renderAdminCommandHints);
    if (toggle) toggle.addEventListener('change', () => {
      if (!getCurrentAdmin()) { toggle.checked = false; return; }
      localStorage.setItem(commandKey(), toggle.checked ? 'true' : 'false');
      syncAdminCommandChat();
    });
    const submit = async () => {
      const value = String(input?.value || '').trim();
      if (!value) return;
      if (!enabledForCurrentAdmin()) { syncAdminCommandChat(); return; }
      await runAdminCommand(value);
      if (!window.__buyAdCommandFailed && input) input.value = '';
      renderAdminCommandHints();
    };
    send?.addEventListener('click', submit);
    document.addEventListener('click', event => {
      if (event.target.closest('#admin-available-commands')) runAdminCommand('/all');
      if (event.target.closest('#admin-kick-user')) showKickUserDialog();
    });
    input?.addEventListener('keydown', event => {
      if (event.key === 'Enter') { event.preventDefault(); submit(); }
    });
    syncAdminCommandChat();
  }
  window.BuyAdAdminCommandChat = { run: runAdminCommand, refresh: syncAdminCommandChat };
  window.BuyAdCheckKickStatus = checkKickStatus;
  startUserNotificationPolling();
  if (GAS_KICK_URL && tg?.initData) setInterval(() => {
    if (!$('screen-kicked') || $('screen-kicked').hidden) checkKickStatus();
  }, 5000);
  if (tg?.initData && window.BuyAdPrivateData?.call) setInterval(async () => {
    try {
      const response = await window.BuyAdPrivateData.call('getMyRestrictions', {
        userIp: cachedClientIp || await getClientIp() || '', userIPs: getSavedUserAPIs(),
        userToken: String(localStorage.getItem(LS.token) || '')
      });
      if (response?.ok && response.data) {
        runtimeAdmin2Config.AdminRestrictions = Array.isArray(response.data.AdminRestrictions) ? response.data.AdminRestrictions : [];
        if (isAdminRestrictionActive('uclose')) {
          try { tg.close(); } catch (_) {}
          hideAllScreens();
          showAppUnavailableModal(localStorage.getItem(LS.lang) || 'ru');
        } else {
          applyAdminFeatureRestrictions();
          handlePendingUserNotification(response.data.UserNotification);
        }
      }
    } catch (error) { console.warn('Не удалось обновить административные ограничения:', error); }
  }, 15000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAdminCommandChat, { once:true });
  else installAdminCommandChat();
})();
