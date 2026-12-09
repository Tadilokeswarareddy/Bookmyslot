const ACCESS = "booklumo.accessToken";
const REFRESH = "booklumo.refreshToken";

export const tokens = {
  getAccess: () => localStorage.getItem(ACCESS),
  getRefresh: () => localStorage.getItem(REFRESH),
  set({ accessToken, refreshToken }) {
    localStorage.setItem(ACCESS, accessToken);
    // A refresh response may not rotate the refresh token; keep the old one then.
    if (refreshToken) localStorage.setItem(REFRESH, refreshToken);
  },
  clear() {
    localStorage.removeItem(ACCESS);
    localStorage.removeItem(REFRESH);
  },
};
