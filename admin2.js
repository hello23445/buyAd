//Пользователю
export const BanForever = []; // { value, reason, adminName, expiresAt, durationDays }
export const BlockCreateAds = []; // { value, reason, adminName, expiresAt, durationDays }; без expiresAt = бессрочно
export const BlockedUsersTelegramID = []; // { value, reason, adminName, expiresAt, durationDays }
export const BlockedUsersIPadresses = []; // { value, reason, adminName, expiresAt, durationDays }
export const UserWarnings = [{"id":"warn_1797075822207_0_r57kj","telegramId":"9163983319","reason":"Хыйаааар","issuedAt":"2026-12-12T11:43:42.207Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":1,"removeAt":"2026-12-17T11:43:42.207Z","lockUntil":"2026-12-17T11:43:42.207Z"},{"id":"warn_1797075822207_1_ro8oh","telegramId":"9163983319","reason":"Хыйаааар","issuedAt":"2026-12-12T11:43:42.208Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":2,"removeAt":"2026-12-17T11:43:42.207Z","lockUntil":"2026-12-17T11:43:42.207Z"},{"id":"warn_1797075822207_2_lnixn","telegramId":"9163983319","reason":"Хыйаааар","issuedAt":"2026-12-12T11:43:42.209Z","adminToken":"6ZW027KA7O61PDE1","adminTelegramId":"6434781065","adminName":"","adminNameHidden":true,"count":3,"removeAt":"2026-12-17T11:43:42.207Z","lockUntil":"2026-12-17T11:43:42.207Z"}]; // { id, token, telegramId, reason, issuedAt, removeAt, adminToken, adminTelegramId, adminName, adminNameHidden, count, lockUntil }
export const UserLogs = []; // IP history is stored privately in Supabase, never in this public file.
//Общее
export const CloseApp = "not_closed"; // '' или 'closed' — если 'closed' тогда приложение будет закрыто для всех кроме админов.
export const GASESES = ""; // '' или 'no' — если 'no' тогда блокируем обращения к GAS.
export const Purchases2 = "enabled"; // '' или 'no' — если 'no' тогда отключаем платежи.
export const disableCreateAds2 = "enabled"; // '' или 'disabled' — если 'disabled' тогда запрещаем создавать рекламу.
export const disableEditingAds = "enabled"; // '' или 'disabled' — если 'disabled' тогда запрещаем редактировать рекламу.


