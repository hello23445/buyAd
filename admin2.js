//Пользователю
export const BanForever = []; // { value, reason, adminName, expiresAt, durationDays }
export const BlockCreateAds = []; // { value, reason, adminName, expiresAt, durationDays }; без expiresAt = бессрочно
export const BlockedUsersTelegramID = []; // { value, reason, adminName, expiresAt, durationDays }
export const BlockedUsersIPadresses = []; // { value, reason, adminName, expiresAt, durationDays }
export const UserWarnings = [{"id":"warn_1797707938542_0_c4vyb","telegramId":"8085105056","reason":"прод","issuedAt":"2026-12-19T19:18:58.542Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":1,"removeAt":"2026-12-21T19:18:58.542Z"},{"id":"warn_1797707938542_1_n6o21","telegramId":"8085105056","reason":"прод","issuedAt":"2026-12-19T19:18:58.543Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":2,"removeAt":"2026-12-23T19:18:58.542Z"},{"id":"warn_1797708236803_0_2oife","telegramId":"9163983319","reason":"прод","issuedAt":"2026-12-19T19:23:56.803Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":1,"removeAt":"2026-12-21T19:23:56.803Z"},{"id":"warn_1797708236803_1_oa3nq","telegramId":"9163983319","reason":"прод","issuedAt":"2026-12-19T19:23:56.804Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":2,"removeAt":"2026-12-23T19:23:56.803Z"}]; // { id, token, telegramId, reason, issuedAt, removeAt, adminToken, adminTelegramId, adminName, adminNameHidden, count, lockUntil }
export const UserLogs = []; // IP history is stored privately in Supabase, never in this public file.
//Общее
export const CloseApp = "not_closed"; // '' или 'closed' — если 'closed' тогда приложение будет закрыто для всех кроме админов.
export const GASESES = ""; // '' или 'no' — если 'no' тогда блокируем обращения к GAS.
export const Purchases2 = "enabled"; // '' или 'no' — если 'no' тогда отключаем платежи.
export const disableCreateAds2 = "enabled"; // '' или 'disabled' — если 'disabled' тогда запрещаем создавать рекламу.
export const disableEditingAds = "enabled"; // '' или 'disabled' — если 'disabled' тогда запрещаем редактировать рекламу.


