import { api, ApiError } from "./api";
import { tokens } from "./tokens";

// Change these paths and field names to match your Spring controllers.
export async function login({ email, password }) {
  const data = await api("/auth/login", { method: "POST", body: { email, password }, auth: false });
  if (!data?.accessToken || !data?.refreshToken) {
    throw new ApiError("Login response did not include both tokens.", 200);
  }
  tokens.set(data);
}

export function register({ fullName, email, password }) {
  return api("/auth/register", { method: "POST", body: { fullName, email, password }, auth: false });
}

export function logout() {
  tokens.clear();
}

export const isLoggedIn = () => Boolean(tokens.getAccess());
