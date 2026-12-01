// js/auth.js

// 1. 帳號密碼設定表
const ACCOUNTS = {
    "fatk": "mbsn8jth",
    "lailai": "bigbang"
};

const COOKIE_NAME = "fatk_lailai_user";

// 2. 設定 Cookie (預設保存 30 天，path=/ 確保全站目錄如 /html/ 都能讀取)
function setLoginCookie(username, days = 30) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(username)}; ${expires}; path=/; SameSite=Lax`;
}

// 3. 讀取 Cookie 取得目前登入的使用者
function getLoggedInUser() {
    const nameEQ = COOKIE_NAME + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(nameEQ) === 0) {
            return decodeURIComponent(c.substring(nameEQ.length, c.length));
        }
    }
    return null;
}

// 4. 驗證帳號密碼
function verifyLogin(username, password) {
    if (ACCOUNTS[username] && ACCOUNTS[username] === password) {
        setLoginCookie(username, 30); // 記住登入 30 天
        return true;
    }
    return false;
}

// 5. 登出並清除 Cookie
function logout() {
    document.cookie = `${COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    // 導回首頁 (依據目前所在位置自動判斷相對路徑)
    if (window.location.pathname.includes('/html/')) {
        window.location.href = "../index.html";
    } else {
        window.location.href = "index.html";
    }
}
