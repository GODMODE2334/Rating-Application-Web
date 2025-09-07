// src/auth.js
export function getToken() {
  try {
    return localStorage.getItem("token");
  } catch (e) {
    return null;
  }
}

export function getUser() {
  try {
    const s = localStorage.getItem("user");
    return s ? JSON.parse(s) : null;
  } catch (e) {
    return null;
  }
}

export function isAuthenticated() {
  return !!getToken() || !!getUser();
}

export function logout() {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  } catch (e) {
    // ignore
  }
}

export const auth = {
isAuthenticated: () => !!localStorage.getItem('token'),
login: (token) => localStorage.setItem('token', token),
logout: () => localStorage.removeItem('token'),
getToken: () => localStorage.getItem('token'),
};