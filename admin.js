/* admin.js — роли администраторов и разрешения.
   Порядок объектов сохранён относительно прежнего списка токенов.
   Имена можно заменить на реальные; токены должны оставаться уникальными. */
const ADMINS = [
  {
    "admin_name": "Главный администратор",
    "admin_level": 5,
    "admin_token": "6ZW027KA7O61PDE1",
    "permissions": {
      "reviewAds": true,
      "viewRestricted": true,
      "viewUserStatistics": true,
      "banToken": true,
      "unban": true,
      "unbanTelegramId": true,
      "unbanIp": true,
      "restrictAds": true,
      "banTelegramId": true,
      "banIp": true,
      "globalCreateToggle": true,
      "manageAdmins": true,
      "changeOwnLevelLocally": true,
      "hideNameOnRejection": true,
      "hideNameOnBan": true,
      "viewOwnIp": true,
      "kickUser": true,
      "issueWarnings": true,
      "removeWarnings": true
    }
  }
];

/* Совместимость с существующим кодом */
const ADMIN_TOKENS = ADMINS.map(admin => admin.admin_token);

/* ЛОКАЛЬНЫЕ ФЛАГИ */
const disableCreateAds = '';
const GASES = '';
const closeApp = '';
const PURCHASES = '';

/* Совместимость со старыми блокировками */
const banForeverAds = [''];
const blockInApp = [];
