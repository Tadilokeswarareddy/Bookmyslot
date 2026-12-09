import { tokens } from "./tokens";

const BASE = "/api";

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function send(path, { method = "GET", body, auth = true } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (auth && tokens.getAccess()) headers.Authorization = `Bearer ${tokens.getAccess()}`;

  try {
    return await fetch(BASE + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Can't reach the server. Check that the backend is running.", 0);
  }
}

// Shared promise, so several 401s at once trigger only one refresh call.
let refreshing = null;

function refreshTokens() {
  refreshing ??= (async () => {
    const refreshToken = tokens.getRefresh();
    if (!refreshToken) return false;
    const res = await send("/auth/refresh", { method: "POST", body: { refreshToken }, auth: false });
    if (res.status === 401 || res.status === 403) {
      tokens.clear();
      return false;
    }
    if (!res.ok) return false;
    tokens.set(await res.json());
    return true;
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

export async function api(path, options = {}) {
  const auth = options.auth ?? true;
  let res = await send(path, options);

  if (res.status === 401 && auth && (await refreshTokens())) {
    res = await send(path, options);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(data?.message ?? `Request failed (${res.status})`, res.status, data?.errors);
  }
  return data;
}
