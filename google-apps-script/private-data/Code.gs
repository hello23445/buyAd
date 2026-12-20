/**
 * BuyAd private data backend.
 * Spreadsheet row 2: A=bot token, B=BanForever, C=BlockCreateAds,
 * D=BlockedUsersTelegramID, E=BlockedUsersIPadresses, F=UserWarnings.
 * G2 stores the private admin registry JSON; H2 stores the private punishment history.
 */
const SPREADSHEET_ID = '1UpHiiY8EiEApSFfxdE0VWlgoGk4M4Vh2-lMBhIiVibI';
const DATA_ROW = 2;
const COLS = {
  BanForever: 2,
  BlockCreateAds: 3,
  BlockedUsersTelegramID: 4,
  BlockedUsersIPadresses: 5,
  UserWarnings: 6
};
const ADMIN_REGISTRY_COL = 7; // G2; never publish this cell.
const HISTORY_COL = 8; // H2; private, user-scoped punishment history.

function doGet(e) {
  const p = (e && e.parameter) || {};
  const callback = /^[A-Za-z_$][0-9A-Za-z_$\.]{0,80}$/.test(p.callback || '') ? p.callback : '';
  let result;
  try {
    const initData = String(p.initData || '');
    const action = String(p.action || '');
    // Read-only restriction checks and user appeal submission may happen after
    // the Mini App has remained open for a while. Keep signature verification,
    // but allow these non-admin actions a longer freshness window.
    const initDataMaxAge = ['getMyRestrictions', 'getMyPunishmentHistory', 'syncMyWarningHistory', 'removeMyWarningHistory', 'recordWarningHistory', 'submitAppeal', 'respondUserNotification'].includes(action) ? 86400 : 3600;
    const user = verifyTelegramInitData_(initData, initDataMaxAge);
    if (action === 'getMyRestrictions') {
      let userIPs = [];
      try {
        const parsedIPs = JSON.parse(String(p.userIPs || '[]'));
        if (Array.isArray(parsedIPs)) userIPs = parsedIPs.map(value => String(value || '').trim()).filter(Boolean);
      } catch (_) {}
      const currentIp = String(p.userIp || '').trim();
      if (currentIp) userIPs.push(currentIp);
      result = { ok: true, data: getMyRestrictions_(user, String(p.userToken || ''), userIPs) };
    } else if (action === 'getMyPunishmentHistory') {
      let userIPs = [];
      try {
        const parsedIPs = JSON.parse(String(p.userIPs || '[]'));
        if (Array.isArray(parsedIPs)) userIPs = parsedIPs.map(value => String(value || '').trim()).filter(Boolean);
      } catch (_) {}
      const currentIp = String(p.userIp || '').trim();
      if (currentIp) userIPs.push(currentIp);
      result = { ok: true, data: { history: getMyPunishmentHistory_(user, String(p.userToken || ''), userIPs) } };
    } else if (action === 'syncMyWarningHistory') {
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: syncMyWarningHistory_(user, String(p.userToken || ''), payload) };
    } else if (action === 'removeMyWarningHistory') {
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: removeMyWarningHistory_(user, String(p.userToken || ''), payload) };
    } else if (action === 'recordWarningHistory') {
      const admin = requireAdmin_(user);
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: recordWarningHistory_(admin, payload) };
    } else if (action === 'getAdminData') {
      const admin = requireAdmin_(user);
      const data = readAllData_();
      data.AdminRestrictions = getMyRestrictions_(user, String(p.userToken || ''), []).AdminRestrictions;
      result = { ok: true, admin: publicAdmin_(admin), data };
    } else if (action === 'adminRestrictionCommand') {
      const admin = requireAdmin_(user);
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: adminRestrictionCommand_(admin, payload) };
    } else if (action === 'adminUserNotifyCommand') {
      const admin = requireAdmin_(user);
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: adminUserNotifyCommand_(admin, payload) };
    } else if (action === 'respondUserNotification') {
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: respondUserNotification_(user, String(p.userToken || ''), payload) };
    } else if (action === 'updatePunishment' || action === 'removePunishment') {
      const admin = requireAdmin_(user);
      const payload = JSON.parse(String(p.payload || '{}'));
      result = { ok: true, result: mutatePunishment_(admin, action, payload) };
    } else if (action === 'getMyAppealInfo') {
      result = { ok: true, appeal: getMyAppealInfo_(user) };
    } else if (action === 'submitAppeal') {
      const payload = JSON.parse(String(p.payload || '{}'));
      try {
        const parsedIPs = JSON.parse(String(p.userIPs || '[]'));
        payload.userIPs = Array.isArray(parsedIPs) ? parsedIPs : [];
      } catch (_) { payload.userIPs = []; }
      payload.userIp = String(p.userIp || payload.userIp || '');
      if (payload.userIp && !payload.userIPs.includes(payload.userIp)) payload.userIPs.push(payload.userIp);
      result = submitAppeal_(user, String(p.userToken || ''), payload);
    } else if (action === 'sendAdNotification') {
      const payload = JSON.parse(String(p.payload || '{}'));
      result = sendAdNotification_(user, payload);
    } else if (action === 'createInvoiceLink') {
      const payload = JSON.parse(String(p.payload || '{}'));
      result = createInvoiceLink_(user, payload);
    } else {
      throw new Error('Неизвестное действие сервера.');
    }
  } catch (err) {
    result = { ok: false, error: String(err && err.message || err) };
  }
  const json = JSON.stringify(result).replace(/</g, '\\u003c');
  if (callback) {
    return ContentService.createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function verifyTelegramInitData_(initData, maxAgeSeconds) {
  if (!initData) throw new Error('Отсутствуют данные авторизации Telegram.');
  const params = {};
  initData.split('&').forEach(part => {
    const i = part.indexOf('=');
    if (i < 0) return;
    params[decodeURIComponent(part.slice(0, i).replace(/\+/g, ' '))] =
      decodeURIComponent(part.slice(i + 1).replace(/\+/g, ' '));
  });
  const hash = String(params.hash || '');
  if (!hash) throw new Error('Подпись Telegram отсутствует.');
  delete params.hash;
  const check = Object.keys(params).sort().map(k => k + '=' + params[k]).join('\n');
  const sheet = getSheet_();
  const botToken = String(sheet.getRange(DATA_ROW, 1).getDisplayValue() || '').trim();
  if (!botToken) throw new Error('В ячейке A2 не задан токен бота.');
  const secret = Utilities.computeHmacSha256Signature(botToken, 'WebAppData');
  const checkBytes = Utilities.newBlob(check, 'text/plain').getBytes();
  const calculated = bytesToHex_(Utilities.computeHmacSha256Signature(checkBytes, secret));
  if (!constantTimeEqual_(calculated, hash.toLowerCase())) throw new Error('Неверная подпись Telegram.');
  const authDate = Number(params.auth_date || 0);
  const now = Math.floor(Date.now() / 1000);
  const allowedAge = Number(maxAgeSeconds) > 0 ? Number(maxAgeSeconds) : 3600;
  if (!authDate || now - authDate > allowedAge || authDate - now > 60) throw new Error('Срок авторизации Telegram истёк. Закройте и заново откройте приложение в Telegram.');
  let user;
  try { user = JSON.parse(params.user || '{}'); } catch (_) { user = {}; }
  if (!user.id) throw new Error('Telegram не передал ID пользователя.');
  return { id: String(user.id), username: String(user.username || '') };
}

function getMyRestrictions_(user, userToken, userIPs) {
  const all = readAllData_();
  const normalizedToken = String(userToken || '').trim();
  const normalizedTelegramId = String(user && user.id || '').trim();
  const isMainAdmin = isMainAdminTelegramId_(normalizedTelegramId);
  const ipSet = new Set((Array.isArray(userIPs) ? userIPs : [userIPs])
    .map(value => String(value || '').trim().toLowerCase())
    .filter(Boolean));

  const matchesUser = (entry, listName) => {
    const value = entryValue_(entry);
    if (!value) return false;
    const tokenMatch = !!normalizedToken && (
      value === normalizedToken ||
      (entry && typeof entry === 'object' && String(entry.token || '') === normalizedToken)
    );
    const telegramMatch = !!normalizedTelegramId && (
      value === normalizedTelegramId ||
      (entry && typeof entry === 'object' && String(entry.telegramId || '') === normalizedTelegramId)
    );
    // The root administrator is exempt from IP bans, even when their current
    // address is shared with or matches an IP present in the ban list.
    const isIpRestriction = listName === 'BlockedUsersIPadresses' ||
      (listName === 'BlockCreateAds' && entry && typeof entry === 'object' &&
        (String(entry.type || '').toLowerCase() === 'ip' || !!entry.ip));
    const ipMatch = !isMainAdmin && isIpRestriction && (
      ipSet.has(value.toLowerCase()) ||
      (entry && typeof entry === 'object' && ipSet.has(String(entry.ip || '').trim().toLowerCase()))
    );
    return tokenMatch || telegramMatch || ipMatch;
  };

  const result = {};
  Object.keys(COLS).forEach(name => {
    // Return the original full records, including reason, administrator and duration metadata.
    result[name] = (all[name] || []).filter(entry => matchesUser(entry, name));
  });
  result.AdminRestrictions = readAdminRestrictions_().filter(entry =>
    (normalizedToken && String(entry.token || '') === normalizedToken) ||
    (normalizedTelegramId && String(entry.telegramId || '') === normalizedTelegramId)
  );
  const pendingNotification = readUserNotifications_().find(entry =>
    (normalizedToken && String(entry.token || '') === normalizedToken) ||
    (normalizedTelegramId && String(entry.telegramId || '') === normalizedTelegramId)
  ) || null;
  result.UserNotification = pendingNotification ? {
    id: String(pendingNotification.id || ''),
    message: String(pendingNotification.message || ''),
    adminName: String(pendingNotification.adminName || ''),
    adminNameHidden: pendingNotification.adminNameHidden === true,
    createdAt: String(pendingNotification.createdAt || '')
  } : null;
  return result;
}

function readAdminRestrictions_() {
  const raw = PropertiesService.getScriptProperties().getProperty('BUYAD_ADMIN_RESTRICTIONS') || '[]';
  let rows;
  try { rows = JSON.parse(raw); } catch (_) { throw new Error('Некорректный список административных ограничений.'); }
  if (!Array.isArray(rows)) throw new Error('Некорректный список административных ограничений.');
  return rows;
}

function adminRestrictionCommand_(admin, payload) {
  if (Number(admin.admin_level || 0) !== 5) throw new Error('Команды доступны только администраторам 5-го уровня.');
  const command = String(payload.command || '').toLowerCase();
  const target = String(payload.target || '').trim();
  const enabled = payload.enabled === true;
  const types = {
    fban: 'fban', uclose: 'uclose', settings_block: 'settings_block',
    block_stats: 'block_stats', freeze_block: 'freeze_block',
    delete_block: 'delete_block', ref_block: 'ref_block', user_joke: 'user_joke',
    user_cblock: 'user_cblock'
  };
  const type = types[command];
  if (!type) throw new Error('Неизвестный тип ограничения.');
  if (!target || (!/^[0-9]+$/.test(target) && !/^[A-Za-z0-9_-]{8,64}$/.test(target))) {
    throw new Error('Укажите корректный Telegram ID или токен пользователя.');
  }
  const targetType = /^[0-9]+$/.test(target) ? 'telegramId' : 'token';
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const properties = PropertiesService.getScriptProperties();
    const rows = readAdminRestrictions_();
    const matches = row => row.type === type && String(row[targetType] || '') === target;
    const before = rows.length;
    const next = rows.filter(row => !matches(row));
    if (enabled) {
      next.push({ type, [targetType]: target, token: targetType === 'token' ? target : '', telegramId: targetType === 'telegramId' ? target : '', issuedBy: String(admin.telegram_id || ''), issuedByName: String(admin.admin_name || ''), issuedAt: new Date().toISOString() });
    }
    properties.setProperty('BUYAD_ADMIN_RESTRICTIONS', JSON.stringify(next));
    return { type, target, enabled, changed: enabled || next.length !== before };
  } finally { lock.releaseLock(); }
}



function readUserNotifications_() {
  const raw = PropertiesService.getScriptProperties().getProperty('BUYAD_USER_NOTIFICATIONS') || '[]';
  let rows;
  try { rows = JSON.parse(raw); } catch (_) { throw new Error('Некорректный список пользовательских уведомлений.'); }
  if (!Array.isArray(rows)) throw new Error('Некорректный список пользовательских уведомлений.');
  return rows;
}

function adminUserNotifyCommand_(admin, payload) {
  if (Number(admin.admin_level || 0) !== 5) throw new Error('Команда доступна только администраторам 5-го уровня.');
  const target = String(payload.target || '').trim();
  const message = String(payload.message || '').trim().slice(0, 1000);
  const hideAdminName = payload.hideAdminName === true;
  if (!target || (!/^[0-9]+$/.test(target) && !/^[A-Za-z0-9_-]{8,64}$/.test(target))) throw new Error('Укажите корректный Telegram ID или токен пользователя.');
  const targetType = /^[0-9]+$/.test(target) ? 'telegramId' : 'token';
  const existingRows = readUserNotifications_();
  if (payload.cancel === true) {
    const rowsAfterCancel = existingRows.filter(row => String(row[targetType] || '') !== target);
    const removed = existingRows.length - rowsAfterCancel.length;
    PropertiesService.getScriptProperties().setProperty('BUYAD_USER_NOTIFICATIONS', JSON.stringify(rowsAfterCancel));
    return { target, cancelled: true, removed };
  }
  if (!message) throw new Error('Текст уведомления не может быть пустым.');
  const rows = existingRows.filter(row => String(row[targetType] || '') !== target);
  rows.push({
    id: Utilities.getUuid(),
    telegramId: targetType === 'telegramId' ? target : '',
    token: targetType === 'token' ? target : '',
    message,
    adminTelegramId: String(admin.telegram_id || ''),
    adminName: hideAdminName ? '' : String(payload.adminName || admin.admin_name || ''),
    adminNameHidden: hideAdminName,
    createdAt: new Date().toISOString()
  });
  PropertiesService.getScriptProperties().setProperty('BUYAD_USER_NOTIFICATIONS', JSON.stringify(rows));
  return { target, notificationCreated: true };
}

function respondUserNotification_(user, userToken, payload) {
  const notificationId = String(payload.notificationId || '').trim();
  const answer = String(payload.answer || '').trim().slice(0, 1000);
  if (!notificationId || !answer) throw new Error('Укажите уведомление и текст ответа.');
  const userId = String(user && user.id || '');
  const token = String(userToken || '').trim();
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const properties = PropertiesService.getScriptProperties();
    const rows = readUserNotifications_();
    const index = rows.findIndex(row => row.id === notificationId &&
      ((userId && String(row.telegramId || '') === userId) || (token && String(row.token || '') === token)));
    if (index < 0) throw new Error('Уведомление не найдено или уже обработано.');
    const notification = rows[index];
    rows.splice(index, 1);
    properties.setProperty('BUYAD_USER_NOTIFICATIONS', JSON.stringify(rows));
    const destination = String(PropertiesService.getScriptProperties().getProperty('BUYAD_NOTIFICATION_CHAT_ID') || notification.adminTelegramId || '').trim();
    let adminNotified = false;
    if (destination) {
      try {
        telegramBotRequest_('sendMessage', {
          chat_id: destination,
          text: '📩 Ответ на запрос пользователю\nTelegram ID: ' + userId +
            '\nАдминистратор: ' + (notification.adminNameHidden ? 'Скрыто' : notification.adminName || 'Не указан') +
            '\nТекст ответа:\n' + answer
        });
        adminNotified = true;
      } catch (error) {
        properties.setProperty('BUYAD_USER_NOTIFICATION_LAST_RESPONSE', JSON.stringify({
          notificationId, telegramId: userId, answer, adminTelegramId: notification.adminTelegramId,
          savedAt: new Date().toISOString(), deliveryError: String(error.message || error)
        }));
      }
    }
    return { submitted: true, adminNotified };
  } finally { lock.releaseLock(); }
}

function isMainAdminTelegramId_(telegramId) {
  const id = String(telegramId || '').trim();
  if (!id) return false;
  const properties = PropertiesService.getScriptProperties();
  const propertyRaw = String(properties.getProperty('BUYAD_ADMIN_REGISTRY_JSON') || '').trim();
  const sheetRaw = String(getSheet_().getRange(DATA_ROW, ADMIN_REGISTRY_COL).getDisplayValue() || '').trim();
  const raw = propertyRaw || sheetRaw;
  if (!raw) return false;
  try {
    const registry = JSON.parse(raw);
    const admins = Array.isArray(registry.admins) ? registry.admins : [];
    return admins.some(admin =>
      String(admin.telegram_id || '').trim() === id &&
      Number(admin.admin_level || 0) >= 5
    );
  } catch (_) {
    return false;
  }
}

function readAllData_() {
  const sheet = getSheet_();
  const out = {};
  Object.keys(COLS).forEach(name => {
    const raw = sheet.getRange(DATA_ROW, COLS[name]).getValue();
    out[name] = parseJsonArray_(raw, name);
  });
  return out;
}

function parseJsonArray_(raw, name) {
  if (Array.isArray(raw)) return raw;
  const text = String(raw == null ? '' : raw).trim();
  if (!text) return [];
  try {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) throw new Error();
    return parsed;
  } catch (_) {
    throw new Error('В ячейке ' + name + ' находится некорректный JSON-массив.');
  }
}

function requireAdmin_(user) {
  // Prefer the private Script Property; G2 is retained as a backwards-compatible fallback.
  const properties = PropertiesService.getScriptProperties();
  const propertyRaw = String(properties.getProperty('BUYAD_ADMIN_REGISTRY_JSON') || '').trim();
  const sheetRaw = String(getSheet_().getRange(DATA_ROW, ADMIN_REGISTRY_COL).getDisplayValue() || '').trim();
  const raw = propertyRaw || sheetRaw;
  if (!raw) {
    throw new Error('Реестр администраторов не настроен: задайте BUYAD_ADMIN_REGISTRY_JSON в свойствах приватного GAS или заполните G2.');
  }
  let registry;
  try {
    registry = JSON.parse(raw);
  } catch (_) {
    throw new Error(propertyRaw
      ? 'Некорректный JSON в свойстве BUYAD_ADMIN_REGISTRY_JSON.'
      : 'Некорректный JSON реестра администраторов в G2.');
  }
  const admins = Array.isArray(registry.admins) ? registry.admins : [];
  const admin = admins.find(x => String(x.telegram_id || '') === user.id);
  if (!admin) throw new Error('Доступ запрещён.');
  return admin;
}

function publicAdmin_(admin) {
  return {
    telegram_id: String(admin.telegram_id),
    admin_name: String(admin.admin_name || ''),
    admin_level: Number(admin.admin_level || 0),
    permissions: admin.permissions || {}
  };
}

function mutatePunishment_(admin, action, payload) {
  const name = String(payload.list || '');
  if (!Object.prototype.hasOwnProperty.call(COLS, name)) throw new Error('Недопустимый список наказаний.');
  if (name === 'UserWarnings') {
    requirePermission_(admin, 'manageWarnings', 2);
  } else {
    const required = {
      BanForever: ['banToken', 2],
      BlockCreateAds: ['restrictAds', 2],
      BlockedUsersTelegramID: ['banTelegramId', 3],
      BlockedUsersIPadresses: ['banIp', 4]
    }[name];
    requirePermission_(admin, required[0], required[1]);
  }
  const value = payload.entry && typeof payload.entry === 'object'
    ? payload.entry
    : { value: String(payload.value || '').trim() };
  const key = name === 'UserWarnings' ? String(value.id || value.warningId || '').trim() : entryValue_(value);
  if (!key) throw new Error('Не указана цель наказания.');
  const targetTelegramId = String(payload.targetTelegramId || (name === 'BlockedUsersTelegramID' ? key : (value && value.telegramId || '')));
  if (targetTelegramId && targetTelegramId === String(admin.telegram_id)) throw new Error('Нельзя применить действие к самому себе.');
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = getSheet_();
    const cell = sheet.getRange(DATA_ROW, COLS[name]);
    const rows = parseJsonArray_(cell.getValue(), name);
    const requestedType = String(value && value.type || '');
    const index = rows.findIndex(row => {
      if (name === 'UserWarnings') return String(row && (row.id || row.warningId) || '') === key;
      return entryValue_(row) === key &&
        (name !== 'BlockCreateAds' || !requestedType || String(row && row.type || '') === requestedType);
    });
    const matchedEntry = index >= 0 ? rows[index] : null;
    const shouldRecordUpdate = action === 'updatePunishment' &&
      (index < 0 || JSON.stringify(matchedEntry) !== JSON.stringify(value));
    const originalRows = rows.slice();
    if (action === 'updatePunishment') {
      if (index >= 0) rows[index] = value;
      else rows.push(value);
    } else {
      if (index >= 0) rows.splice(index, 1);
    }
    cell.setValue(JSON.stringify(rows));
    try {
      if (shouldRecordUpdate || (action === 'removePunishment' && index >= 0)) updatePunishmentHistory_(name, action, action === 'removePunishment' && matchedEntry ? matchedEntry : value, admin);
    } catch (historyError) {
      cell.setValue(JSON.stringify(originalRows));
      throw new Error('Не удалось сохранить историю наказаний; изменение отменено: ' + String(historyError && historyError.message || historyError));
    }
    if (action === 'removePunishment') resetAppealsForPunishment_(name, value);
    return { list: name, count: rows.length };
  } finally {
    lock.releaseLock();
  }
}


function readPunishmentHistory_() {
  const raw = getSheet_().getRange(DATA_ROW, HISTORY_COL).getValue();
  return parseJsonArray_(raw, 'PunishmentHistory');
}

function writePunishmentHistory_(rows) {
  getSheet_().getRange(DATA_ROW, HISTORY_COL).setValue(JSON.stringify(rows));
}

function historyRecordFromEntry_(listName, entry, admin, useCurrentTime) {
  const value = entry && typeof entry === 'object' ? entry : { value: String(entry || '') };
  const identifier = entryValue_(value);
  let targetType = 'token';
  if (listName === 'BlockedUsersTelegramID') targetType = 'telegramId';
  else if (listName === 'BlockedUsersIPadresses') targetType = 'ip';
  else if (listName === 'BlockCreateAds') {
    targetType = String(value.type || (value.ip ? 'ip' : value.telegramId ? 'telegramId' : 'token'));
  } else if (listName === 'UserWarnings') {
    targetType = value.token ? 'token' : 'telegramId';
  }
  const type = listName === 'UserWarnings'
    ? 'warning'
    : listName === 'BlockCreateAds'
      ? 'ads_restriction'
      : listName === 'BlockedUsersIPadresses' || targetType === 'ip'
        ? 'ip_ban'
        : 'account_ban';
  const warningId = listName === 'UserWarnings' ? String(value.id || value.warningId || '') : '';
  return {
    id: warningId || Utilities.getUuid(),
    warningId,
    type,
    sourceList: listName,
    targetType,
    targetIdentifier: identifier,
    targetToken: targetType === 'token' ? identifier : String(value.token || ''),
    targetTelegramId: targetType === 'telegramId' ? identifier : String(value.telegramId || ''),
    targetIp: targetType === 'ip' ? identifier : String(value.ip || ''),
    reason: String(value.reason || value.reasonText || value.description || ''),
    issuedAt: String(value.issuedAt || value.timestamp || (useCurrentTime ? new Date().toISOString() : '')),
    expiresAt: String(value.expiresAt || value.removeAt || value.lockUntil || ''),
    durationDays: value.durationDays == null ? (listName === 'UserWarnings' ? (value.lockUntil ? 5 : 2) : null) : value.durationDays,
    count: value.count == null ? '' : value.count,
    adminName: String(value.adminName || value.issuedByName || (admin && admin.admin_name) || ''),
    adminNameHidden: value.adminNameHidden === true || value.admin_name_hidden === true,
    adminTelegramId: String(value.issuedByTelegramId || value.issued_by_telegram_id || (admin && admin.telegram_id) || ''),
    issuedByTelegramId: String(value.issuedByTelegramId || value.issued_by_telegram_id || (admin && admin.telegram_id) || ''),
    removedAt: '',
    removedByTelegramId: '',
    removedByName: '',
    removalReason: '',
    legacyImported: false
  };
}

function historySignature_(row) {
  if (row && row.warningId) return 'warning:' + String(row.warningId);
  return [
    String(row && row.sourceList || ''),
    String(row && row.targetType || ''),
    String(row && row.targetIdentifier || ''),
    String(row && row.issuedAt || '')
  ].join('|');
}

function historyIsActive_(row, nowMs) {
  if (row && row.removedAt) return false;
  const expiry = Date.parse(row && row.expiresAt || '');
  return !Number.isFinite(expiry) || expiry > nowMs;
}

function updatePunishmentHistory_(listName, action, entry, admin) {
  const history = readPunishmentHistory_();
  const record = historyRecordFromEntry_(listName, entry, admin, action === 'updatePunishment');
  const now = new Date().toISOString();
  const nowMs = Date.parse(now);
  const sameTarget = row =>
    String(row.sourceList || '') === listName &&
    String(row.targetType || '') === record.targetType &&
    String(row.targetIdentifier || '') === record.targetIdentifier;
  if (action === 'updatePunishment') {
    if (listName === 'UserWarnings' && history.some(row => String(row.warningId || row.id || '') === String(record.warningId || ''))) {
      return;
    }
    if (listName !== 'UserWarnings') {
      history.forEach(row => {
        if (sameTarget(row) && historyIsActive_(row, nowMs)) {
          row.removedAt = now;
          row.removedByTelegramId = String(admin.telegram_id || '');
          row.removedByName = String(admin.admin_name || '');
          row.removalReason = 'Заменено новым наказанием';
        }
      });
    }
    record.adminName = record.adminName || String(admin.admin_name || '');
    record.adminTelegramId = String(admin.telegram_id || record.adminTelegramId || '');
    record.issuedByTelegramId = record.adminTelegramId;
    history.push(record);
  } else if (action === 'removePunishment') {
    const matches = history
      .map((row, index) => ({ row, index }))
      .filter(item => sameTarget(item.row) && historyIsActive_(item.row, nowMs))
      .sort((a, b) => Date.parse(b.row.issuedAt || 0) - Date.parse(a.row.issuedAt || 0));
    const row = matches.length ? matches[0].row : record;
    if (!matches.length) history.push(row);
    row.removedAt = now;
    row.removedByTelegramId = String(admin.telegram_id || '');
    row.removedByName = String(admin.admin_name || '');
    row.removalReason = 'Снято администратором';
  }
  writePunishmentHistory_(history);
}

function historyMatchesUser_(row, user, userToken, userIPs) {
  const token = String(userToken || '').trim();
  const telegramId = String(user && user.id || '').trim();
  const ips = new Set((Array.isArray(userIPs) ? userIPs : [userIPs])
    .map(value => String(value || '').trim().toLowerCase()).filter(Boolean));
  if (token && String(row.targetToken || '') === token) return true;
  if (telegramId && String(row.targetTelegramId || '') === telegramId) return true;
  const ip = String(row.targetIp || '').trim().toLowerCase();
  return !!ip && ips.has(ip);
}

function getMyPunishmentHistory_(user, userToken, userIPs) {
  const restrictions = getMyRestrictions_(user, userToken, userIPs);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const history = readPunishmentHistory_();
    const signatures = new Set(history.map(historySignature_));
    let changed = false;
    Object.keys(COLS).forEach(name => {
      (restrictions[name] || []).forEach(entry => {
        const record = historyRecordFromEntry_(name, entry, null, false);
        if (!historyMatchesUser_(record, user, userToken, userIPs)) return;
        const signature = historySignature_(record);
        if (signatures.has(signature)) return;
        record.legacyImported = true;
        history.push(record);
        signatures.add(signature);
        changed = true;
      });
    });
    if (changed) writePunishmentHistory_(history);
    return history
      .filter(row => historyMatchesUser_(row, user, userToken, userIPs))
      .sort((a, b) => Date.parse(b.issuedAt || 0) - Date.parse(a.issuedAt || 0));
  } finally {
    lock.releaseLock();
  }
}

function syncMyWarningHistory_(user, userToken, payload) {
  const entries = Array.isArray(payload && payload.entries) ? payload.entries.slice(0, 100) : [];
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const history = readPunishmentHistory_();
    const signatures = new Set(history.map(historySignature_));
    let added = 0;
    entries.forEach(entry => {
      if (!entry || typeof entry !== 'object') return;
      const record = historyRecordFromEntry_('UserWarnings', entry, null, false);
      if (!historyMatchesUser_(record, user, userToken, [])) return;
      if (!record.warningId || signatures.has(historySignature_(record))) return;
      record.legacyImported = true;
      history.push(record);
      signatures.add(historySignature_(record));
      added++;
    });
    if (added) writePunishmentHistory_(history);
    return { added };
  } finally {
    lock.releaseLock();
  }
}

function recordWarningHistory_(admin, payload) {
  const operation = String(payload && payload.operation || '');
  requirePermission_(admin, operation === 'remove' ? 'removeWarnings' : 'issueWarnings', 2);
  const entry = payload && payload.entry && typeof payload.entry === 'object' ? payload.entry : null;
  if (!entry || !entry.id) throw new Error('Не указана запись предупреждения.');
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const history = readPunishmentHistory_();
    const warningId = String(entry.id);
    let row = history.find(item => String(item.warningId || item.id || '') === warningId);
    if (operation === 'issue') {
      if (!row) {
        row = historyRecordFromEntry_('UserWarnings', entry, admin, false);
        row.adminName = entry.adminNameHidden ? '' : String(entry.adminName || admin.admin_name || '');
        row.adminNameHidden = entry.adminNameHidden === true;
        row.adminTelegramId = String(entry.adminTelegramId || admin.telegram_id || '');
        row.issuedByTelegramId = row.adminTelegramId;
        history.push(row);
        writePunishmentHistory_(history);
      }
      return { recorded: true, operation };
    }
    if (operation === 'remove') {
      if (!row) {
        row = historyRecordFromEntry_('UserWarnings', entry, admin, false);
        row.adminName = entry.adminNameHidden ? '' : String(entry.adminName || admin.admin_name || '');
        row.adminNameHidden = entry.adminNameHidden === true;
        history.push(row);
      }
      row.removedAt = new Date().toISOString();
      row.removedByTelegramId = String(admin.telegram_id || '');
      row.removedByName = String(admin.admin_name || '');
      row.removalReason = 'Снято администратором';
      writePunishmentHistory_(history);
      return { recorded: true, operation };
    }
    throw new Error('Неизвестная операция с историей предупреждений.');
  } finally {
    lock.releaseLock();
  }
}

function syncOwnWarningRecord_(user, userToken, entry, removalReason) {
  if (!entry || typeof entry !== 'object' || !entry.id) throw new Error('Не указана запись предупреждения.');
  const record = historyRecordFromEntry_('UserWarnings', entry, null, false);
  if (!historyMatchesUser_(record, user, userToken, [])) throw new Error('Предупреждение не принадлежит этому аккаунту.');
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const history = readPunishmentHistory_();
    const warningId = String(entry.id);
    let row = history.find(item => String(item.warningId || item.id || '') === warningId);
    if (!row) {
      row = record;
      history.push(row);
    }
    row.removedAt = new Date().toISOString();
    row.removedByTelegramId = String(user && user.id || '');
    row.removedByName = '';
    row.removalReason = String(removalReason || 'Снято пользователем');
    writePunishmentHistory_(history);
    return { recorded: true };
  } finally {
    lock.releaseLock();
  }
}

function removeMyWarningHistory_(user, userToken, payload) {
  return syncOwnWarningRecord_(user, userToken, payload && payload.entry, 'Удалено пользователем за 250 кристаллов');
}

function resetAppealsForPunishment_(listName, removedEntry) {
  const properties = PropertiesService.getScriptProperties();
  const removedValue = entryValue_(removedEntry);
  const all = properties.getProperties();
  Object.keys(all).filter(key => key.indexOf('BUYAD_APPEAL_') === 0).forEach(key => {
    let saved;
    try { saved = JSON.parse(all[key]); } catch (_) { saved = null; }
    if (!saved) return;
    let matches = false;
    if (listName === 'BanForever') matches = saved.type === 'token' && saved.token === removedValue;
    else if (listName === 'BlockedUsersTelegramID') matches = saved.type === 'telegram' && saved.telegramId === removedValue;
    else if (listName === 'BlockedUsersIPadresses') matches = saved.type === 'ip' && Array.isArray(saved.userIPs) && saved.userIPs.map(v => String(v).toLowerCase()).includes(removedValue.toLowerCase());
    else if (listName === 'UserWarnings') matches = saved.type === 'warnings';
    if (matches) properties.deleteProperty(key);
  });
}

function requirePermission_(admin, permission, minimumLevel) {
  const level = Number(admin.admin_level || 0);
  const permissions = admin.permissions || {};
  if (permissions[permission] === false || (!Object.prototype.hasOwnProperty.call(permissions, permission) && level < minimumLevel)) {
    throw new Error('Недостаточно прав для этой операции.');
  }
}

function entryValue_(entry) {
  if (entry && typeof entry === 'object') {
    return String(entry.value || entry.token || entry.ip || entry.telegramId || '').trim();
  }
  return String(entry || '').trim();
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0];
  if (!sheet) throw new Error('В таблице не найден лист.');
  return sheet;
}

function bytesToHex_(bytes) {
  return bytes.map(b => ('0' + ((b + 256) % 256).toString(16)).slice(-2)).join('');
}

function constantTimeEqual_(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}


function getBotToken_() {
  const token = String(getSheet_().getRange(DATA_ROW, 1).getDisplayValue() || '').trim();
  if (!token) throw new Error('В ячейке A2 не задан токен бота.');
  return token;
}

function telegramBotRequest_(method, payload) {
  const response = UrlFetchApp.fetch('https://api.telegram.org/bot' + getBotToken_() + '/' + method, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload || {}),
    muteHttpExceptions: true
  });
  let data;
  try { data = JSON.parse(response.getContentText()); }
  catch (_) { throw new Error('Telegram вернул некорректный ответ.'); }
  if (!data.ok) throw new Error(String(data.description || 'Ошибка Telegram Bot API.'));
  return data.result;
}

function sendAdNotification_(user, payload) {
  const chatId = String(PropertiesService.getScriptProperties().getProperty('BUYAD_NOTIFICATION_CHAT_ID') || '').trim();
  if (!chatId) throw new Error('Не задано свойство BUYAD_NOTIFICATION_CHAT_ID в настройках GAS.');
  const adName = String(payload.adName || '').slice(0, 120);
  const userIp = String(payload.userIp || 'unknown').slice(0, 80);
  const message = [
    '🆕 Новая реклама!',
    'Название рекламы: ' + adName,
    'Telegram ID создателя: ' + user.id,
    'IP-адрес создателя: ' + userIp
  ].join('\n');
  telegramBotRequest_('sendMessage', { chat_id: chatId, text: message });
  return { ok: true };
}



function submitAppeal_(user, userToken, payload) {
  const properties = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const userIPs = Array.isArray(payload.userIPs) ? payload.userIPs.map(v => String(v || '').trim()).filter(Boolean) : [];
    const restrictions = getMyRestrictions_(user, userToken, userIPs);
    const match = (list) => Array.isArray(list) && list.length ? list[0] : null;
    // Read the live warning list directly as well: older warning entries can
    // be omitted by the generic restriction matcher when their legacy owner
    // fields differ from the current token/Telegram ID field names.
    const allWarningRows = readAllData_().UserWarnings || [];
    const belongsToCurrentUser = entry => {
      const value = entry && typeof entry === 'object' ? entry : {};
      const tokens = [value.token, value.userToken, value.user_token].filter(Boolean).map(String);
      const ids = [value.telegramId, value.telegramID, value.userId, value.user_id].filter(Boolean).map(String);
      return (!!userToken && tokens.includes(String(userToken))) ||
        (!!user && !!user.id && ids.includes(String(user.id)));
    };
    const restrictedWarnings = Array.isArray(restrictions.UserWarnings) ? restrictions.UserWarnings : [];
    const warningRows = allWarningRows.filter(belongsToCurrentUser);
    restrictedWarnings.forEach(entry => {
      const id = String(entry && (entry.id || entry.warningId) || '');
      if (!id || !warningRows.some(row => String(row && (row.id || row.warningId) || '') === id)) warningRows.push(entry);
    });
    const requested = payload.punishment && typeof payload.punishment === 'object' ? payload.punishment : {};
    const requestedSource = String(requested.sourceList || '');
    if (['BanForever', 'BlockedUsersTelegramID', 'BlockedUsersIPadresses'].includes(requestedSource)) {
      throw new Error('Апелляцию на блокировку аккаунта можно подать только с экрана блокировки.');
    }
    const requestedIdentifier = String(requested.targetIdentifier || '');
    const requestedWarningId = String(requested.warningId || '');
    const candidates = [
      ...warningRows.map(entry => ({ type: 'warning', sourceList: 'UserWarnings', label: 'Предупреждение', entry })),
      ...(Array.isArray(restrictions.BlockCreateAds) ? restrictions.BlockCreateAds : []).map(entry => ({ type: 'ads', sourceList: 'BlockCreateAds', label: 'Блокировка рекламы', entry })),
      ...(restrictions.BanForever || []).map(entry => ({ type: 'token', sourceList: 'BanForever', label: 'Блокировка аккаунта по токену', entry })),
      ...(restrictions.BlockedUsersTelegramID || []).map(entry => ({ type: 'telegram', sourceList: 'BlockedUsersTelegramID', label: 'Блокировка аккаунта по Telegram ID', entry })),
      ...(restrictions.BlockedUsersIPadresses || []).map(entry => ({ type: 'ip', sourceList: 'BlockedUsersIPadresses', label: 'Блокировка аккаунта по IP-адресу', entry }))
    ];
    let active = requestedSource ? candidates.find(item => {
      if (item.sourceList !== requestedSource) return false;
      const entry = item.entry && typeof item.entry === 'object' ? item.entry : {};
      const idMatch = requestedWarningId && String(entry.id || entry.warningId || '') === requestedWarningId;
      const entryToken = String(entry.token || entry.userToken || entry.user_token || '');
      const entryTelegramId = String(entry.telegramId || entry.telegramID || entry.userId || entry.user_id || '');
      const identifierMatch = requestedIdentifier && (
        entryValue_(entry) === requestedIdentifier ||
        (requested.targetType === 'token' && entryToken === requestedIdentifier) ||
        (requested.targetType === 'telegramId' && entryTelegramId === requestedIdentifier) ||
        entryToken === requestedIdentifier || entryTelegramId === requestedIdentifier
      );
      const reasonMatch = !requested.reason || String(entry.reason || entry.reasonText || entry.description || '') === String(requested.reason);
      const issued = String(entry.issuedAt || entry.timestamp || entry.createdAt || '');
      const issuedMatch = !requested.issuedAt || !issued || issued === String(requested.issuedAt) ||
        (Date.parse(issued) && Date.parse(String(requested.issuedAt)) &&
          Math.abs(Date.parse(issued) - Date.parse(String(requested.issuedAt))) < 60000);
      // Candidates in warningRows are already scoped to the authenticated user.
      // An exact warning ID is authoritative; legacy history text/date fields may differ.
      return idMatch || (identifierMatch && reasonMatch && issuedMatch);
    }) : null;
    // Some old history rows have a generated history UUID instead of the original
    // warning ID. In that case resolve against the authenticated user's live warning.
    if (!active && requestedSource === 'UserWarnings') {
      const now = Date.now();
      const userWarnings = warningRows.filter(entry => {
        const value = entry && typeof entry === 'object' ? entry : {};
        const expiry = Date.parse(value.lockUntil || value.removeAt || value.expiresAt || '');
        if (Number.isFinite(expiry) && expiry <= now) return false;
        const issued = String(value.issuedAt || value.timestamp || value.createdAt || '');
        const requestedDateMatches = !requested.issuedAt || !issued ||
          issued === String(requested.issuedAt) ||
          (Date.parse(issued) && Date.parse(String(requested.issuedAt)) &&
            Math.abs(Date.parse(issued) - Date.parse(String(requested.issuedAt))) < 60000);
        const reasonMatches = !requested.reason ||
          String(value.reason || value.reasonText || value.description || '') === String(requested.reason);
        const ownerMatches = belongsToCurrentUser(value) ||
          (requested.targetType === 'token' && String(value.token || value.userToken || value.user_token || '') === requestedIdentifier) ||
          (requested.targetType === 'telegramId' && String(value.telegramId || value.telegramID || value.userId || value.user_id || '') === requestedIdentifier);
        const identifierMatches = requestedIdentifier && (
          String(value.token || value.userToken || value.user_token || '') === requestedIdentifier ||
          String(value.telegramId || value.telegramID || value.userId || value.user_id || '') === requestedIdentifier
        );
        return ownerMatches && (requestedDateMatches && reasonMatches || identifierMatches);
      }).sort((a, b) => Date.parse(b.issuedAt || b.timestamp || b.createdAt || 0) - Date.parse(a.issuedAt || a.timestamp || a.createdAt || 0));
      if (userWarnings.length) active = { type: 'warning', sourceList: 'UserWarnings', label: 'Предупреждение', entry: userWarnings[0] };
    }
    if (active) active = { ...active };
    if (!active && !requestedSource) {
      active = [
        { type: 'token', sourceList: 'BanForever', label: 'Блокировка аккаунта по токену', entry: match(restrictions.BanForever) },
        { type: 'telegram', sourceList: 'BlockedUsersTelegramID', label: 'Блокировка аккаунта по Telegram ID', entry: match(restrictions.BlockedUsersTelegramID) },
        { type: 'ip', sourceList: 'BlockedUsersIPadresses', label: 'Блокировка аккаунта по IP-адресу', entry: match(restrictions.BlockedUsersIPadresses) },
        { type: 'warnings', sourceList: 'UserWarnings', label: 'Блокировка за 3/3 предупреждений', entry: warningRows.length >= 3 ? warningRows[warningRows.length - 1] : null }
      ].find(item => item.entry);
    }
    const key = 'BUYAD_APPEAL_' + String(user.id);
    if (!active) {
      properties.deleteProperty(key);
      throw new Error('Не удалось подтвердить это активное наказание. Обновите список наказаний и попробуйте снова.');
    }
    // Keep one appeal per конкретное наказание, not per user forever.
    // If an old punishment was removed and a new one was issued, its fingerprint
    // differs and the user may submit a new appeal even if stale state remains.
    const punishmentSignature = Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      active.type + '|' + JSON.stringify(active.entry),
      Utilities.Charset.UTF_8
    ).map(byte => ('0' + ((byte + 256) % 256).toString(16)).slice(-2)).join('');
    const existing = properties.getProperty(key);
    if (existing) {
      let saved;
      try { saved = JSON.parse(existing); } catch (_) { saved = null; }
      if (saved && saved.appealNumber && saved.punishmentSignature === punishmentSignature) {
        const previousSubmittedAt = Date.parse(saved.submittedAt || '');
        const cooldownMs = 20 * 60 * 1000;
        const elapsedMs = Number.isFinite(previousSubmittedAt) ? Date.now() - previousSubmittedAt : 0;
        if (elapsedMs < cooldownMs) {
          const remainingMinutes = Math.max(1, Math.ceil((cooldownMs - Math.max(0, elapsedMs)) / 60000));
          throw new Error('Повторно подать апелляцию на это наказание можно через ' + remainingMinutes + ' мин. после предыдущей подачи.');
        }
      }
      // A different punishment, or the same punishment after the 20-minute cooldown,
      // can start a new appeal cycle.
    }

    const appealNumber = String(Math.floor(1111 + Math.random() * (99999999 - 1111 + 1)));
    const reason = String(payload.explanation || '');
    if (reason.length > 500) throw new Error('Объяснение не должно превышать 500 символов.');
    const entry = active.entry && typeof active.entry === 'object' ? active.entry : {};
    const issuerId = String(entry.issuedByTelegramId || entry.issued_by_telegram_id || entry.adminTelegramId || entry.admin_telegram_id || entry.issuedById || entry.issued_by || (typeof entry.issuedBy === 'string' && /^\\d+$/.test(entry.issuedBy) ? entry.issuedBy : '') || '').trim();
    // Appeal notifications always identify the issuing administrator, even if their
    // public name was hidden on the user's blocked screen.
    const adminName = resolveAdminName_(entry.adminName || entry.admin_name || entry.issuedByName || entry.issued_by_name || '', issuerId || (typeof entry.issuedBy === 'string' ? entry.issuedBy : ''), entry.adminToken || entry.admin_token || entry.issuedByToken || entry.issued_by_token || '');
    const durationRaw = String(entry.duration || entry.period || entry.expiresIn || '');
    const expiresRaw = entry.expiresAt || entry.expires_at || entry.until || '';
    const isForever = entry.durationDays === null || entry.durationDays === '' ||
      /навсегда|forever|permanent/i.test(durationRaw) ||
      /навсегда|forever|permanent/i.test(String(expiresRaw)) ||
      (!expiresRaw && !entry.durationDays && !entry.expiresIn && !entry.period);
    const duration = durationRaw || (isForever || !expiresRaw ? 'Навсегда' : 'До ' + formatAppealDate_(expiresRaw));
    const issuedAtRaw = entry.createdAt || entry.created_at || entry.issuedAt || entry.issued_at || entry.date || entry.timestamp || '';
    const issuedAt = issuedAtRaw ? formatAppealDate_(issuedAtRaw) : 'Не указана';
    const expiresAt = isForever ? 'Навсегда' : (expiresRaw ? formatAppealDate_(expiresRaw) : 'Не указана');
    const reasonText = String(entry.reason || entry.reasonText || entry.description || 'Не указана');
    const warnings = warningRows.length;
    const userIp = String(payload.userIp || 'Не удалось определить');
    const ipHistory = userIPs.length ? userIPs.join(', ') : 'Нет данных';
    const adsCount = String(payload.adsCount ?? 'Не удалось получить');
    const crystals = String(payload.crystals ?? 'Не удалось получить');
    const status = active.label;
    const submittedAt = new Date();
    const submittedAtText = Utilities.formatDate(submittedAt, 'Europe/Moscow', 'dd.MM.yyyy, HH:mm:ss');
    const appealTarget = active.type === 'warning' ? 'Предупреждение'
      : active.type === 'ads' ? 'Блокировка рекламы'
      : active.label;
    const adminToken = String(entry.adminToken || entry.admin_token || entry.issuedByToken || entry.issued_by_token || '');
    const adminIdentity = [adminName, issuerId ? 'Telegram ID: ' + issuerId : '', adminToken ? 'Токен: ' + adminToken : '']
      .filter(Boolean).join(' / ') || 'Не указано';
    const message = [
      '📨 АПЕЛЛЯЦИЯ №' + appealNumber,
      '',
      '👤 Информация о пользователе:',
      '1. Telegram ID пользователя: <code>' + escapeTelegramHtml_(user.id) + '</code>',
      '2. Токен пользователя: <code>' + escapeTelegramHtml_(userToken || 'Не указан') + '</code>',
      '3. IP-адрес пользователя: <code>' + escapeTelegramHtml_(userIp) + '</code>',
      '4. История адресов пользователя: ' + escapeTelegramHtml_(ipHistory),
      '5. Заблокированный IP-адрес: ' + escapeTelegramHtml_(active.type === 'ip' ? entryValue_(entry) : 'Не применимо'),
      '',
      '📊 Информация об аккаунте пользователя:',
      '1. Создано реклам: ' + escapeTelegramHtml_(adsCount),
      '2. Количество кристаллов: ' + escapeTelegramHtml_(crystals),
      '3. Статус: ' + escapeTelegramHtml_(String(payload.accountStatus || status)),
      '4. Количество активных предупреждений: ' + warnings,
      '',
      '🔒 Информация об апелляции:',
      '1. Апелляция подана на: ' + escapeTelegramHtml_(appealTarget),
      '2. Причина выдачи наказания: ' + escapeTelegramHtml_(reasonText),
      '3. Выдал: ' + escapeTelegramHtml_(adminIdentity),
      '4. Когда выдано: ' + escapeTelegramHtml_(issuedAt),
      '5. Срок действия: ' + escapeTelegramHtml_(duration),
      '6. Срок окончания: ' + escapeTelegramHtml_(expiresAt),
      '',
      '💬 Объяснение пользователя: ' + escapeTelegramHtml_(reason || 'Не предоставлено'),
      '',
      '🕒 Дата подачи: ' + submittedAtText,
      '📨 Номер апелляции: ' + appealNumber
    ].join('\n');
    const chatId = String(properties.getProperty('BUYAD_APPEALS_CHAT_ID') || properties.getProperty('BUYAD_NOTIFICATION_CHAT_ID') || '').trim();
    if (!chatId) throw new Error('Не настроен чат для получения апелляций (BUYAD_APPEALS_CHAT_ID).');
    telegramBotRequest_('sendMessage', { chat_id: chatId, text: message, parse_mode: 'HTML', disable_web_page_preview: true });
    const appealInfo = {
      appealNumber,
      submittedAt: submittedAt.toISOString(),
      sourceList: active.sourceList,
      type: active.type,
      warningId: String(entry.id || entry.warningId || ''),
      targetIdentifier: String(requested.targetIdentifier || entryValue_(entry) || ''),
      targetType: String(requested.targetType || (active.type === 'warning' ? (entry.token ? 'token' : 'telegramId') : active.type)),
      entryValue: entryValue_(entry),
      punishmentTarget: appealTarget,
      punishmentReason: reasonText,
      adminIdentity,
      adminName,
      issuedAt: issuedAtRaw,
      duration,
      expiresAt: expiresRaw,
      explanation: reason || '',
      userTelegramId: String(user.id),
      userToken: String(userToken || ''),
      userIp,
      ipHistory,
      adsCount,
      crystals,
      accountStatus: String(payload.accountStatus || status),
      activeWarnings: warnings
    };
    properties.setProperty(key, JSON.stringify({
      appealNumber, type: active.type, sourceList: active.sourceList, warningId: appealInfo.warningId,
      punishmentSignature, token: String(userToken || ''), telegramId: String(user.id), userIPs,
      entryValue: entryValue_(active.entry), submittedAt: submittedAt.toISOString(), appealInfo
    }));
    return { ok: true, alreadySubmitted: false, appealNumber, submittedAt: submittedAt.toISOString(), appealInfo };
  } finally {
    lock.releaseLock();
  }
}

function getMyAppealInfo_(user) {
  const key = 'BUYAD_APPEAL_' + String(user && user.id || '');
  const raw = PropertiesService.getScriptProperties().getProperty(key);
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw);
    if (!saved || String(saved.telegramId || '') !== String(user.id)) return null;
    return saved.appealInfo || {
      appealNumber: saved.appealNumber || '',
      submittedAt: saved.submittedAt || '',
      sourceList: saved.sourceList || '',
      type: saved.type || '',
      warningId: saved.warningId || '',
      entryValue: saved.entryValue || ''
    };
  } catch (_) {
    return null;
  }
}

function escapeTelegramHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function resolveAdminName_(name, telegramId, adminToken) {
  const directName = String(name || '').trim();
  if (directName && !/^\\d+$/.test(directName)) return directName;
  const id = String(telegramId || '').trim();
  const token = String(adminToken || '').trim();
  if (!id && !token) return 'Не указано';
  try {
    const properties = PropertiesService.getScriptProperties();
    const propertyRaw = String(properties.getProperty('BUYAD_ADMIN_REGISTRY_JSON') || '').trim();
    const sheetRaw = String(getSheet_().getRange(DATA_ROW, ADMIN_REGISTRY_COL).getDisplayValue() || '').trim();
    const registry = JSON.parse(propertyRaw || sheetRaw || '{}');
    const admins = Array.isArray(registry.admins) ? registry.admins : [];
    const admin = admins.find(item => {
      const ids = [item.telegram_id, item.telegramId, item.admin_telegram_id, item.adminTelegramId, item.user_id, item.userId]
        .filter(Boolean).map(value => String(value).trim());
      const tokens = [item.admin_token, item.adminToken, item.token]
        .filter(Boolean).map(value => String(value).trim());
      return (id && ids.includes(id)) || (token && tokens.includes(token));
    });
    return String(admin && (admin.admin_name || admin.adminName || admin.name || admin.full_name || admin.fullName) || 'Не указано');
  } catch (_) {
    return 'Не указано';
  }
}

function formatAppealDate_(value) {
  let date;
  if (typeof value === 'number' || /^\\d{10,13}$/.test(String(value || '').trim())) {
    let n = Number(value);
    if (String(Math.trunc(n)).length === 10) n *= 1000;
    date = new Date(n);
  } else {
    date = new Date(value);
  }
  if (isNaN(date.getTime())) return String(value);
  return Utilities.formatDate(date, 'Europe/Moscow', 'dd.MM.yyyy, HH:mm:ss');
}

function createInvoiceLink_(user, payload) {
  const amount = Number(payload.amount);
  const stars = Number(payload.stars);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1000000 ||
      !Number.isSafeInteger(stars) || stars < 1 || stars > 1000000) {
    throw new Error('Некорректная сумма платежа.');
  }
  const result = telegramBotRequest_('createInvoiceLink', {
    title: String(payload.title || (amount + ' Crystals')).slice(0, 32),
    description: String(payload.description || '').slice(0, 255),
    payload: String(payload.payload || (user.id + ':' + amount)).slice(0, 128),
    currency: 'XTR',
    prices: [{ label: 'Crystals', amount: stars }]
  });
  return { ok: true, invoiceLink: String(result || '') };
}
