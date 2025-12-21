export const AUTH_KEY = 'yalynka_user_email';

export function isAuthenticated() {
  try {
    const v = localStorage.getItem(AUTH_KEY);
    return Boolean(v && v.length > 0);
  } catch (e) {
    return false;
  }
}

export function loginUser(email) {
  try {
    localStorage.setItem(AUTH_KEY, String(email || '').trim());
  } catch (e) {
    // ignore
  }
}

export function logoutUser() {
  try {
    localStorage.removeItem(AUTH_KEY);
  } catch (e) {
    // ignore
  }
}

export function getUserEmail() {
  try {
    return localStorage.getItem(AUTH_KEY) || null;
  } catch (e) {
    return null;
  }
}
