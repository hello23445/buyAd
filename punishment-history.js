/* BuyAd private punishment history UI. */
(() => {
  'use strict';

  const state = {
    category: 'all',
    status: 'all',
    records: [],
    loading: false,
    error: '',
    nextRefreshAt: 0,
    preloaded: false,
    appealInfo: null
  };
  let screen = null;
  let list = null;
  let filters = null;
  let summary = null;
  let statusLine = null;
  let refreshTimer = null;

  const lang = () => localStorage.getItem('lang') === 'en' ? 'en' : 'ru';
  const tx = (ru, en) => lang() === 'ru' ? ru : en;
  const token = () => String(
    localStorage.getItem('get_UserToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('userToken') || ''
  );
  const telegramId = () => String(window.Telegram?.WebApp?.initDataUnsafe?.user?.id || '');
  const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function formatDate(value) {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) return tx('Не указана', 'Not provided');
    return date.toLocaleString(lang() === 'ru' ? 'ru-RU' : 'en-GB', {
      day: '2-digit', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  function cutoffDate() {
    const date = new Date();
    const day = date.getDate();
    date.setDate(1);
    date.setMonth(date.getMonth() - 2);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(day, lastDay));
    return date;
  }

  function typeOf(row) {
    // The source list is authoritative for legacy records whose stored type
    // may use an older label or may be missing altogether.
    const source = String(row.sourceList || row.listName || row.source || '');
    if (source === 'UserWarnings') return 'warning';
    if (source === 'BlockCreateAds') return 'ads_restriction';
    if (source === 'BlockedUsersIPadresses') return 'account_ban';
    if (source === 'BanForever' || source === 'BlockedUsersTelegramID') return 'account_ban';

    const rawType = String(row.type || row.punishmentType || '').toLowerCase();
    if (['warning', 'userwarning', 'user_warnings'].includes(rawType)) return 'warning';
    if (['ads_restriction', 'blockcreateads', 'ads', 'ad_block'].includes(rawType)) return 'ads_restriction';
    if (['ip_ban', 'ipban', 'ip_block', 'blockedusersipaddresses', 'blockedusersipadresses'].includes(rawType)) return 'account_ban';
    if (['account_ban', 'accountban', 'ban', 'banforever', 'blockeduserstelegramid', 'telegram_ban', 'token_ban'].includes(rawType)) return 'account_ban';

    // Some historical rows have no sourceList but retain target identifiers.
    if (row.targetType === 'telegramId' || row.targetType === 'token') return 'account_ban';
    return 'other';
  }

  function isActive(row) {
    // Any explicit removal/revocation marker takes precedence over the original expiry.
    const removedAt = row.removedAt || row.removed_at || row.revokedAt || row.revoked_at ||
      row.cancelledAt || row.canceledAt || row.deletedAt || row.removalDate || '';
    const removalStatus = String(row.status || row.state || '').toLowerCase();
    if (removedAt || row.removed === true || row.revoked === true ||
        row.isRemoved === true || row.active === false ||
        ['removed', 'revoked', 'cancelled', 'canceled', 'inactive', 'expired'].includes(removalStatus)) return false;
    const expiry = Date.parse(row.expiresAt || row.removeAt || row.lockUntil || '');
    return !Number.isFinite(expiry) || expiry > Date.now();
  }

  function isInPeriod(row) {
    const cutoff = cutoffDate().getTime();
    const issued = Date.parse(row.issuedAt || row.timestamp || row.createdAt || '');
    const removed = Date.parse(row.removedAt || '');
    const expiry = Date.parse(row.expiresAt || row.removeAt || row.lockUntil || '');
    return (Number.isFinite(issued) && issued >= cutoff) ||
      (Number.isFinite(removed) && removed >= cutoff) ||
      (!isActive(row) && Number.isFinite(expiry) && expiry >= cutoff) ||
      (!Number.isFinite(issued) && isActive(row));
  }

  function categoryLabel(type, row) {
    if (type === 'warning') return tx('Предупреждение', 'Warning');
    if (type === 'account_ban') {
      if (row.sourceList === 'BlockedUsersIPadresses' || row.targetType === 'ip' || row.targetIp) {
        return tx('Блокировка аккаунта по IP-адресу', 'Account block by IP address');
      }
      return row.targetType === 'telegramId'
        ? tx('Блокировка аккаунта по Telegram ID', 'Account block by Telegram ID')
        : tx('Блокировка аккаунта по токену', 'Account block by token');
    }
    if (type === 'ads_restriction') return tx('Блокировка создания и редактирования реклам', 'Ad creation and editing restriction');
    return tx('Другое наказание', 'Other restriction');
  }

  function categoryMatches(row) {
    const type = typeOf(row);
    switch (state.category) {
      case 'blocks': return type !== 'warning';
      case 'account': return type === 'account_ban';
      case 'warnings': return type === 'warning';
      case 'ads': return type === 'ads_restriction';
      case 'ip': return type === 'ip_ban';
      case 'other': return type === 'other';
      default: return true;
    }
  }

  function statusMatches(row) {
    if (state.status === 'active') return isActive(row);
    if (state.status === 'inactive') return !isActive(row);
    return true;
  }

  function filterRecords() {
    return state.records
      .filter(isInPeriod)
      .filter(categoryMatches)
      .filter(statusMatches)
      .sort((a, b) => {
        const aTime = Date.parse(a.issuedAt || a.removedAt || 0) || 0;
        const bTime = Date.parse(b.issuedAt || b.removedAt || 0) || 0;
        return bTime - aTime;
      });
  }

  function buildWarningFallback(row) {
    return {
      id: row.id || '',
      warningId: row.id || '',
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
    };
  }

  function createScreen() {
    if (screen || !document.querySelector('main')) return;
    screen = document.createElement('section');
    screen.id = 'screen-punishment-history';
    screen.className = 'screen';
    screen.hidden = true;
    screen.innerHTML =
      '<div class="stack">' +
        '<div class="screen__head">' +
          '<button class="back-btn" id="back-from-punishment-history" type="button" aria-label="Back"><i class="fa-solid fa-arrow-left"></i></button>' +
          '<div class="screen__title" id="punishment-history-title"></div>' +
          '<button id="refresh-punishment-history" class="btn btn--ghost" type="button"><i class="fa-solid fa-rotate"></i><span></span></button>' +
        '</div>' +
        '<div class="card">' +
          '<div class="punishment-history__stats" id="punishment-history-summary"></div>' +
        '</div>' +
        '<div class="card punishment-history__filter-card">' +
          '<div class="punishment-history__filter-heading" id="punishment-history-category-heading"></div>' +
          '<div class="punishment-history__filters" id="punishment-history-category-filters"></div>' +
          '<div class="punishment-history__filter-heading punishment-history__filter-heading--status" id="punishment-history-status-heading"></div>' +
          '<div class="punishment-history__filters" id="punishment-history-status-filters"></div>' +
        '</div>' +
        '<div id="punishment-history-status-line" class="hint" role="status" aria-live="polite"></div>' +
        '<div id="punishment-history-list" class="stack-sm"></div>' +
      '</div>';
    document.querySelector('main').appendChild(screen);
    list = screen.querySelector('#punishment-history-list');
    filters = screen.querySelector('.punishment-history__filter-card');
    summary = screen.querySelector('#punishment-history-summary');
    statusLine = screen.querySelector('#punishment-history-status-line');

    screen.querySelector('#back-from-punishment-history').addEventListener('click', close);
    screen.querySelector('#refresh-punishment-history').addEventListener('click', () => load(false));
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter-group][data-filter-value]');
      if (!button) return;
      if (button.dataset.filterGroup === 'category') state.category = button.dataset.filterValue;
      if (button.dataset.filterGroup === 'status') state.status = button.dataset.filterValue;
      render();
    });
    list.addEventListener('click', event => {
      const infoButton = event.target.closest('.punishment-history__appeal-info');
      if (infoButton) {
        const row = state.records.find(item => String(item.id || item.warningId || '') === String(infoButton.dataset.appealId || ''));
        if (row && state.appealInfo) openAppealInfoModal(state.appealInfo);
        return;
      }
      const appealButton = event.target.closest('.punishment-history__appeal');
      if (appealButton) {
        const row = state.records.find(item => String(item.id || item.warningId || '') === String(appealButton.dataset.appealId || ''));
        if (row) openAppealModal(row);
        return;
      }
      const removeButton = event.target.closest('.punishment-history__remove-warning');
      if (removeButton) {
        const warningApi = window.BuyAdWarnings;
        const purchase = warningApi && warningApi.purchaseWarningRemoval;
        if (typeof purchase !== 'function') {
          window.openModal?.(tx('Удаление недоступно', 'Removal unavailable'), tx('Обновите приложение и попробуйте снова.', 'Update the app and try again.'));
          return;
        }
        purchase.call(warningApi, removeButton.dataset.warningId).catch(error => {
          window.openModal?.(tx('Ошибка удаления', 'Removal error'), error?.message || String(error));
        });
      }
    });
    applyLanguage();
  }

  function filterButton(group, value, label) {
    const selected = group === 'category' ? state.category === value : state.status === value;
    return '<button type="button" class="punishment-history__filter' + (selected ? ' is-active' : '') +
      '" data-filter-group="' + group + '" data-filter-value="' + value + '"' +
      (selected ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' + escapeHtml(label) + '</button>';
  }

  function applyLanguage() {
    const title = tx('Список наказаний', 'Punishment list');
    const newButton = document.querySelector('#settings-nav-punishments .menu__text');
    if (newButton) newButton.textContent = title;
    if (!screen) return;
    screen.querySelector('#punishment-history-title').textContent = title;
    screen.querySelector('#punishment-history-category-heading').textContent = tx('Категории', 'Categories');
    screen.querySelector('#punishment-history-status-heading').textContent = tx('Статус', 'Status');
    render();
  }

  function renderFilters() {
    const categoryRoot = screen.querySelector('#punishment-history-category-filters');
    const statusRoot = screen.querySelector('#punishment-history-status-filters');
    categoryRoot.innerHTML = [
      filterButton('category', 'all', tx('Все', 'All')),
      filterButton('category', 'blocks', tx('Все блокировки', 'All blocks')),
      filterButton('category', 'account', tx('Блокировки аккаунта', 'Account blocks')),
      filterButton('category', 'warnings', tx('Предупреждения', 'Warnings')),
      filterButton('category', 'ads', tx('Блокировки реклам', 'Ad restrictions')),
      filterButton('category', 'other', tx('Другие', 'Other'))
    ].join('');
    statusRoot.innerHTML = [
      filterButton('status', 'all', tx('Все статусы', 'Any status')),
      filterButton('status', 'active', tx('Активные', 'Active')),
      filterButton('status', 'inactive', tx('Неактивные', 'Inactive'))
    ].join('');
  }

  function recordCard(row) {
    const type = typeOf(row);
    const active = isActive(row);
    const identityType = row.targetType === 'telegramId'
      ? tx('Telegram ID', 'Telegram ID')
      : row.targetType === 'ip'
        ? tx('Адрес', 'Address')
        : tx('Токен', 'Token');
    const identity = row.targetIdentifier || row.targetToken || row.targetTelegramId || row.targetIp || '';
    const expiry = row.expiresAt || row.removeAt || row.lockUntil;
    const duration = row.durationDays == null || row.durationDays === ''
      ? (expiry ? tx('До указанной даты', 'Until the listed date') : tx('Бессрочно', 'Indefinite'))
      : String(row.durationDays) + ' ' + tx('дн.', 'days');
    const adminName = row.adminNameHidden
      ? tx('Скрыто', 'Hidden')
      : (row.adminName || tx('Не указан', 'Not provided'));
    const reason = row.reason || tx('Не указана', 'Not specified');
    const lines = [
      '<div class="punishment-history__detail"><span>' + escapeHtml(tx('Выдано', 'Issued')) + '</span><strong>' + escapeHtml(formatDate(row.issuedAt)) + '</strong></div>',
      '<div class="punishment-history__detail"><span>' + escapeHtml(tx('Срок', 'Duration')) + '</span><strong>' + escapeHtml(duration) + '</strong></div>',
      '<div class="punishment-history__detail"><span>' + escapeHtml(tx('Причина', 'Reason')) + '</span><strong class="punishment-history__reason">' + escapeHtml(reason) + '</strong></div>',
      '<div class="punishment-history__detail"><span>' + escapeHtml(tx('Идентификатор', 'Identifier')) + '</span><strong class="punishment-history__identifier">' + escapeHtml(identityType + (identity ? ': ' + identity : '')) + '</strong></div>',
      '<div class="punishment-history__detail"><span>' + escapeHtml(tx('Выдал', 'Issued by')) + '</span><strong>' + escapeHtml(adminName) + '</strong></div>'
    ];
    if (type === 'warning' && row.count) {
      lines.push('<div class="punishment-history__detail"><span>' + escapeHtml(tx('Счёт предупреждений', 'Warning count')) + '</span><strong>' + escapeHtml(String(row.count) + '/3') + '</strong></div>');
    }
    if (expiry) {
      lines.push('<div class="punishment-history__detail"><span>' + escapeHtml(active ? tx('Действует до', 'Expires') : tx('Срок окончания', 'Ended')) + '</span><strong>' + escapeHtml(formatDate(expiry)) + '</strong></div>');
    }
    if (row.removedAt) {
      lines.push('<div class="punishment-history__detail"><span>' + escapeHtml(tx('Снято', 'Removed')) + '</span><strong>' + escapeHtml(formatDate(row.removedAt)) + '</strong></div>');
      if (row.removedByName) {
        lines.push('<div class="punishment-history__detail"><span>' + escapeHtml(tx('Снял', 'Removed by')) + '</span><strong>' + escapeHtml(row.removedByName) + '</strong></div>');
      } else if (row.removedByTelegramId && row.removedByTelegramId !== telegramId()) {
        lines.push('<div class="punishment-history__detail"><span>' + escapeHtml(tx('Telegram ID снявшего', 'Remover Telegram ID')) + '</span><strong>' + escapeHtml(row.removedByTelegramId) + '</strong></div>');
      }
    } else if (!active) {
      lines.push('<div class="punishment-history__detail"><span>' + escapeHtml(tx('Статус', 'Status')) + '</span><strong>' + escapeHtml(tx('Срок действия истёк', 'The restriction has expired')) + '</strong></div>');
    }
    const appealSubmitted = type !== 'warning' && !!state.appealInfo && appealMatchesRow(state.appealInfo, row) && appealCooldownActive(state.appealInfo);
    const actions = active
      ? '<div class="punishment-history__actions">' +
          (type === 'ads_restriction' ? (appealSubmitted
            ? '<button type="button" class="btn btn--primary punishment-history__appeal-info" data-appeal-id="' + escapeHtml(row.id || row.warningId || '') + '">' + escapeHtml(tx('Информация о апелляции', 'Appeal information')) + '</button>'
            : '<button type="button" class="btn btn--primary punishment-history__appeal" data-appeal-id="' + escapeHtml(row.id || row.warningId || '') + '">' + escapeHtml(tx('Подать апелляцию', 'Submit an appeal')) + '</button>') : '') +
          (type === 'warning' && row.warningId
            ? '<button type="button" class="btn btn--ghost punishment-history__remove-warning" data-warning-id="' + escapeHtml(row.warningId) + '">' + escapeHtml(tx('Удалить предупреждение за 250💎', 'Remove warning for 250💎')) + '</button>'
            : '') +
        '</div>'
      : '';
    return '<article class="card punishment-history__entry ' + (active ? 'is-active' : 'is-inactive') + '">' +
      '<div class="punishment-history__entry-head">' +
        '<div class="punishment-history__entry-title">' + escapeHtml(categoryLabel(type, row)) + '</div>' +
        '<span class="punishment-history__badge ' + (active ? 'is-active' : 'is-inactive') + '">' +
          escapeHtml(active ? tx('Активно', 'Active') : tx('Неактивно', 'Inactive')) +
        '</span>' +
      '</div>' +
      '<div class="punishment-history__details">' + lines.join('') + '</div>' +
      actions +
    '</article>';
  }

  function render() {
    if (!screen || screen.hidden) return;
    renderFilters();
    const visible = filterRecords();
    const allInPeriod = state.records.filter(isInPeriod);
    const activeCount = allInPeriod.filter(isActive).length;
    const inactiveCount = allInPeriod.length - activeCount;
    summary.innerHTML =
      '<div class="punishment-history__stat"><strong>' + allInPeriod.length + '</strong><span>' + escapeHtml(tx('Всего', 'Total')) + '</span></div>' +
      '<div class="punishment-history__stat"><strong>' + activeCount + '</strong><span>' + escapeHtml(tx('Активных', 'Active')) + '</span></div>' +
      '<div class="punishment-history__stat"><strong>' + inactiveCount + '</strong><span>' + escapeHtml(tx('Неактивных', 'Inactive')) + '</span></div>';
    if (state.loading) {
      statusLine.textContent = tx('Загружаем историю наказаний…', 'Loading punishment history…');
      list.innerHTML = '<div class="card punishment-history__empty"><i class="fa-solid fa-spinner fa-spin"></i><span>' + escapeHtml(statusLine.textContent) + '</span></div>';
      return;
    }
    if (state.error) {
      statusLine.textContent = state.error;
      list.innerHTML = '<div class="card punishment-history__empty"><i class="fa-solid fa-circle-exclamation"></i><span>' + escapeHtml(state.error) + '</span><button type="button" class="btn btn--primary" id="retry-punishment-history">' + escapeHtml(tx('Повторить', 'Try again')) + '</button></div>';
      list.querySelector('#retry-punishment-history')?.addEventListener('click', load);
      return;
    }
    statusLine.textContent = tx('Записей в выбранном фильтре: ', 'Records in selected filter: ') + visible.length;
    if (!visible.length) {
      list.innerHTML = '<div class="card punishment-history__empty"><i class="fa-regular fa-folder-open"></i><strong>' +
        escapeHtml(tx('Ничего не найдено', 'Nothing found')) + '</strong><span>' +
        escapeHtml(tx('За выбранный период и с этими фильтрами наказаний нет.', 'There are no punishments for this period with the selected filters.')) +
        '</span></div>';
      return;
    }
    list.innerHTML = visible.map(recordCard).join('');
  }

  function appealCooldownActive(appeal) {
    const submittedAt = Date.parse(appeal && appeal.submittedAt || '');
    return !Number.isFinite(submittedAt) || Date.now() - submittedAt < 20 * 60 * 1000;
  }

  function appealMatchesRow(appeal, row) {
    if (!appeal || !row) return false;
    const source = String(row.sourceList || (typeOf(row) === 'warning' ? 'UserWarnings' : ''));
    const appealSource = String(appeal.sourceList || '');
    if (appealSource && source && appealSource !== source) return false;
    const warningId = String(row.warningId || (typeOf(row) === 'warning' ? row.id : '') || '');
    if (warningId && appeal.warningId && warningId === String(appeal.warningId)) return true;
    const identifier = String(row.targetIdentifier || row.targetToken || row.targetTelegramId || row.targetIp || '');
    if (identifier && appeal.targetIdentifier && identifier === String(appeal.targetIdentifier)) {
      const rowDate = Date.parse(row.issuedAt || '');
      const appealDate = Date.parse(appeal.issuedAt || '');
      return !rowDate || !appealDate || Math.abs(rowDate - appealDate) < 60000;
    }
    return !appealSource && appeal.type === typeOf(row) && String(appeal.entryValue || '') === identifier;
  }

  function saveAppealInfoLocally(info) {
    try { localStorage.setItem('buyAdPunishmentAppealInfo', JSON.stringify(info)); } catch (_) {}
  }

  async function copyAppealText(value, button) {
    const text = String(value == null ? '' : value);
    if (!text || !button) return;
    const original = button.innerHTML;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('copy failed');
      }
      button.innerHTML = '<i class="fa-solid fa-check"></i><span>' + escapeHtml(tx('Скопировано', 'Copied')) + '</span>';
      button.classList.add('is-copied');
      button.setAttribute('aria-label', tx('Скопировано', 'Copied'));
      window.setTimeout(() => {
        if (!button.isConnected) return;
        button.innerHTML = original;
        button.classList.remove('is-copied');
        button.setAttribute('aria-label', tx('Скопировать', 'Copy'));
      }, 1600);
    } catch (_) {
      button.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i><span>' + escapeHtml(tx('Ошибка', 'Failed')) + '</span>';
      button.classList.add('is-error');
      window.setTimeout(() => {
        if (!button.isConnected) return;
        button.innerHTML = original;
        button.classList.remove('is-error');
      }, 1800);
    }
  }

  function openAppealInfoModal(appeal) {
    const status = tx('Апелляция подана', 'Appeal submitted');
    const fields = [
      { key: 'status', label: tx('Статус', 'Status'), value: status, icon: 'fa-circle-check' },
      { key: 'date', label: tx('Дата подачи', 'Submission date'), value: formatDate(appeal.submittedAt), icon: 'fa-calendar-days' },
      { key: 'number', label: tx('Номер апелляции', 'Appeal number'), value: String(appeal.appealNumber || '—'), icon: 'fa-hashtag' }
    ];
    const body = document.createElement('div');
    body.className = 'appeal-info';
    const hero = document.createElement('div');
    hero.className = 'appeal-info__hero';
    hero.innerHTML =
      '<div class="appeal-info__hero-icon"><i class="fa-solid fa-check"></i></div>' +
      '<div class="appeal-info__hero-title">' + escapeHtml(status) + '</div>' +
      '<div class="appeal-info__hero-caption">' + escapeHtml(tx('Ваше обращение зарегистрировано.', 'Your appeal has been registered.')) + '</div>';
    const details = document.createElement('div');
    details.className = 'appeal-info__details';
    fields.forEach(field => {
      const row = document.createElement('div');
      row.className = 'appeal-info__row';
      const copyValue = document.createElement('div');
      copyValue.className = 'appeal-info__value';
      const label = document.createElement('div');
      label.className = 'appeal-info__label';
      label.textContent = field.label;
      const value = document.createElement('div');
      value.className = 'appeal-info__text';
      value.textContent = field.value;
      copyValue.append(label, value);
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'appeal-info__copy';
      copy.innerHTML = '<i class="fa-regular fa-copy"></i><span>' + escapeHtml(tx('Скопировать', 'Copy')) + '</span>';
      copy.setAttribute('aria-label', tx('Скопировать', 'Copy'));
      copy.addEventListener('click', () => copyAppealText(field.value, copy));
      row.append(copyValue, copy);
      details.appendChild(row);
    });
    body.append(hero, details);
    window.openModal?.(tx('Информация об апелляции', 'Appeal information'), body, [
      { text: tx('Закрыть', 'Close'), class: 'btn btn--primary' }
    ]);
  }

  async function loadAppealInfo() {
    try {
      const api = window.BuyAdPrivateData;
      if (!api || typeof api.call !== 'function') return;
      const response = await api.call('getMyAppealInfo');
      if (response && response.ok === true && response.appeal) {
        state.appealInfo = response.appeal;
        saveAppealInfoLocally(response.appeal);
      } else if (!state.appealInfo) {
        try {
          const cached = JSON.parse(localStorage.getItem('buyAdPunishmentAppealInfo') || 'null');
          if (cached) state.appealInfo = cached;
        } catch (_) {}
      }
      render();
    } catch (error) {
      console.warn('BuyAd appeal info load failed:', error);
      if (!state.appealInfo) {
        try {
          state.appealInfo = JSON.parse(localStorage.getItem('buyAdPunishmentAppealInfo') || 'null');
        } catch (_) {}
      }
    }
  }

  function openAppealModal(row) {
    if (!row || typeOf(row) === 'warning') return;
    const body = document.createElement('div');
    body.className = 'stack-sm';
    const hint = document.createElement('p');
    hint.className = 'hint';
    hint.textContent = tx('Объяснение необязательно. При желании опишите обстоятельства. Максимум 500 символов.', 'An explanation is optional. You may describe the circumstances if you wish. Maximum 500 characters.');
    const textarea = document.createElement('textarea');
    textarea.className = 'textarea';
    textarea.rows = 5;
    textarea.maxLength = 500;
    textarea.placeholder = tx('Ваше объяснение…', 'Your explanation…');
    const counter = document.createElement('div');
    counter.className = 'hint';
    counter.textContent = '0/500';
    textarea.addEventListener('input', () => { counter.textContent = textarea.value.length + '/500'; });
    body.append(hint, textarea, counter);
    if (typeof window.openModal !== 'function') {
      window.alert(tx('Окно апелляции недоступно.', 'Appeal dialog is unavailable.'));
      return;
    }
    window.openModal(tx('Подать апелляцию', 'Submit an appeal'), body, [
      { text: tx('Отмена', 'Cancel'), class: 'btn btn--ghost' },
      { text: tx('Отправить', 'Send'), class: 'btn btn--primary', onClick: () => submitAppeal(row, textarea.value) }
    ]);
    textarea.focus();
  }

  function showPunishmentOperationLoader(message) {
    const overlay = document.createElement('div');
    overlay.className = 'preloader punishment-operation-loader';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;visibility:visible;opacity:1;align-items:center;justify-content:center;box-sizing:border-box;padding:max(24px, env(safe-area-inset-top)) 24px max(24px, env(safe-area-inset-bottom));background:#0b1220;color:#cbd3ff;';
    const card = document.createElement('div');
    card.className = 'preloader__card';
    card.style.cssText = 'max-width:320px;text-align:center;';
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.setAttribute('aria-label', 'Loading');
    spinner.style.cssText = 'width:42px;height:42px;margin:0 auto 16px;border:4px solid rgba(255,255,255,.15);border-top-color:#4f6cff;border-radius:50%;animation:buyad-startup-spin 1s linear infinite;';
    const label = document.createElement('div');
    label.className = 'preloader__text';
    label.style.cssText = 'line-height:1.5;text-align:center;';
    label.textContent = message || tx('Отправляем апелляцию…', 'Submitting appeal…');
    card.append(spinner, label);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    return () => overlay.remove();
  }

  async function submitAppeal(row, explanation) {
    if (!row || typeOf(row) === 'warning') return;
    const text = String(explanation || '').trim();
    const api = window.BuyAdPrivateData;
    if (!api || typeof api.call !== 'function') {
      window.openModal?.(tx('Ошибка отправки', 'Submission error'), tx('Приватный сервер недоступен.', 'Private server is unavailable.'));
      return;
    }
    const hideLoader = showPunishmentOperationLoader(tx('Отправляем апелляцию…', 'Submitting appeal…'));
    try {
      const userIPs = typeof window.getSavedUserAPIs === 'function' ? window.getSavedUserAPIs() : (() => {
        try { return JSON.parse(localStorage.getItem('userAPIs') || '[]'); } catch (_) { return []; }
      })();
      let userIp = '';
      try { userIp = await window.getClientIp?.() || ''; } catch (_) {}
      try { await window.updateAdsCount?.(); } catch (_) {}
      let crystals = localStorage.getItem('crystals') || '0';
      try { crystals = String(await window.BuyAdRefreshCrystals?.() ?? crystals); } catch (_) {}
      const warnings = window.BuyAdWarnings?.warningsFor?.(token(), telegramId()) || [];
      const selectedType = typeOf(row);
      const status = selectedType === 'account_ban' || window.BuyAdWarnings?.isAccessLocked?.()
        ? tx('Заблокирован', 'Blocked')
        : selectedType === 'ads_restriction'
          ? tx('Ограничено создание/редактирование рекламы', 'Ad creation/editing restricted')
          : tx('Активен', 'Active');
      const response = await api.call('submitAppeal', {
        explanation: text,
        punishment: {
          id: row.id || row.warningId || '',
          warningId: row.warningId || (typeOf(row) === 'warning' ? row.id : ''),
          sourceList: row.sourceList || (typeOf(row) === 'warning' ? 'UserWarnings' : ''),
          targetType: row.targetType || '',
          targetIdentifier: row.targetIdentifier || '',
          issuedAt: row.issuedAt || '',
          reason: row.reason || ''
        },
        userIp,
        userIPs,
        adsCount: localStorage.getItem('adsCount') || '0',
        crystals,
        accountStatus: status,
        activeWarnings: warnings.length
      });
      if (!response || response.ok !== true) throw new Error(response?.error || tx('Не удалось отправить апелляцию.', 'Could not submit appeal.'));
      const result = response.result || response;
      state.appealInfo = result.appealInfo || {
        appealNumber: result.appealNumber || '',
        submittedAt: result.submittedAt || new Date().toISOString(),
        sourceList: row.sourceList || (typeOf(row) === 'warning' ? 'UserWarnings' : ''),
        type: typeOf(row),
        warningId: row.warningId || (typeOf(row) === 'warning' ? row.id : ''),
        targetIdentifier: row.targetIdentifier || '',
        targetType: row.targetType || '',
        punishmentTarget: categoryLabel(typeOf(row), row),
        punishmentReason: row.reason || '',
        issuedAt: row.issuedAt || '',
        duration: row.durationDays == null ? (row.expiresAt ? tx('До указанной даты', 'Until listed date') : tx('Бессрочно', 'Indefinite')) : String(row.durationDays) + ' ' + tx('дн.', 'days'),
        expiresAt: row.expiresAt || row.removeAt || row.lockUntil || '',
        explanation: text
      };
      saveAppealInfoLocally(state.appealInfo);
      render();
      openAppealInfoModal(state.appealInfo);
    } catch (error) {
      window.openModal?.(tx('Ошибка отправки апелляции', 'Appeal submission failed'), error?.message || String(error));
    } finally {
      hideLoader();
    }
  }

  function updateRefreshButton() {
    if (!screen) return;
    const button = screen.querySelector('#refresh-punishment-history');
    if (!button) return;
    const remaining = Math.max(0, state.nextRefreshAt - Date.now());
    const seconds = Math.ceil(remaining / 1000);
    button.disabled = state.loading || seconds > 0;
    const label = seconds > 0
      ? tx('Обновить', 'Refresh') + ' (' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') + ')'
      : tx('Обновить', 'Refresh');
    button.querySelector('span').textContent = label;
    button.setAttribute('aria-label', label);
  }

  function startRefreshCooldown() {
    state.nextRefreshAt = Date.now() + 120000;
    if (refreshTimer) clearInterval(refreshTimer);
    updateRefreshButton();
    refreshTimer = setInterval(() => {
      updateRefreshButton();
      if (Date.now() >= state.nextRefreshAt) {
        clearInterval(refreshTimer);
        refreshTimer = null;
      }
    }, 1000);
  }

  async function load(force = false) {
    if (!screen) createScreen();
    if (!screen) return;
    if (state.loading) return;
    if (!force && Date.now() < state.nextRefreshAt) return;
    startRefreshCooldown();
    state.loading = true;
    state.error = '';
    render();
    try {
      const api = window.BuyAdPrivateData;
      if (!api || typeof api.call !== 'function') throw new Error(tx('Приватный сервер наказаний недоступен.', 'The private punishment server is unavailable.'));
      try { await window.BuyAdWarnings?.loadCloudWarnings?.(); } catch (_) {}
      const currentWarnings = window.BuyAdWarnings?.warningsFor?.(token(), telegramId()) || [];
      if (currentWarnings.length) {
        try {
          const synced = await api.call('syncMyWarningHistory', { entries: currentWarnings });
          if (!synced || synced.ok !== true) console.warn('BuyAd warning history sync:', synced?.error || 'failed');
        } catch (syncError) {
          console.warn('BuyAd warning history sync failed:', syncError);
        }
      }
      const userIPs = typeof window.getSavedUserAPIs === 'function' ? window.getSavedUserAPIs() : [];
      let userIp = '';
      if (typeof window.getClientIp === 'function') {
        try { userIp = await window.getClientIp() || ''; } catch (_) {}
      }
      const response = await api.call('getMyPunishmentHistory', { userIp, userIPs });
      if (!response || response.ok !== true || !response.data) {
        throw new Error(response?.error || tx('Не удалось получить историю наказаний.', 'Could not load punishment history.'));
      }
      const records = Array.isArray(response.data.history) ? response.data.history : [];
      const knownWarnings = new Set(records.map(row => String(row.warningId || row.id || '')).filter(Boolean));
      currentWarnings.forEach(row => {
        if (row && row.id && !knownWarnings.has(String(row.id))) records.push(buildWarningFallback(row));
      });
      state.records = records;
      state.error = '';
      await loadAppealInfo();
    } catch (error) {
      state.error = error?.message || String(error);
    } finally {
      state.loading = false;
      render();
      updateRefreshButton();
    }
  }

  async function open(category = 'all') {
    createScreen();
    if (!screen) return;
    state.category = category || 'all';
    state.status = 'all';
    state.error = '';
    document.querySelectorAll('.screen').forEach(item => { item.hidden = item !== screen; });
    screen.hidden = false;
    if (typeof window.setTelegramSettingsButtonVisible === 'function') window.setTelegramSettingsButtonVisible(false);
    if (window.Telegram?.WebApp?.SettingsButton) {
      try { window.Telegram.WebApp.SettingsButton.hide(); } catch (_) {}
    }
    if (typeof window.refreshBackButton === 'function') window.refreshBackButton();
    applyLanguage();
    if (!state.preloaded) await load(true);
    else {
      render();
      updateRefreshButton();
    }
  }

  function close() {
    if (!screen) return;
    screen.hidden = true;
    const settings = document.getElementById('screen-settings');
    document.querySelectorAll('.screen').forEach(item => { item.hidden = item !== settings; });
    if (typeof window.refreshBackButton === 'function') window.refreshBackButton();
  }

  function install() {
    createScreen();
    const preload = window.__buyAdPreflight?.punishmentHistory;
    if (preload && typeof preload === 'object') {
      state.records = Array.isArray(preload.history) ? preload.history : [];
      state.preloaded = true;
      state.error = preload.ok === true ? '' : (preload.error || tx('Не удалось загрузить историю наказаний.', 'Could not load punishment history.'));
      const loadedAt = Number(preload.loadedAt || 0);
      state.nextRefreshAt = loadedAt ? loadedAt + 120000 : 0;
      if (state.nextRefreshAt > Date.now()) {
        if (refreshTimer) clearInterval(refreshTimer);
        refreshTimer = setInterval(() => {
          updateRefreshButton();
          if (Date.now() >= state.nextRefreshAt) {
            clearInterval(refreshTimer);
            refreshTimer = null;
          }
        }, 1000);
      }
    }
    document.getElementById('settings-nav-punishments')?.addEventListener('click', () => open('all'));
    window.addEventListener('buyad:punishment-history-refresh', () => {
      if (screen && !screen.hidden) load(true);
    });
    applyLanguage();
  }

  window.BuyAdPunishmentHistory = { open, close, load, applyLanguage };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true });
  } else {
    install();
  }
})();