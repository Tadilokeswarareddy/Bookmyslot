import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isLoggedIn } from "../lib/auth";

// These only control what the UI shows. Spring Security must still verify every request.
export function ProtectedRoute() {
  const location = useLocation();
  return isLoggedIn() ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

export function GuestRoute() {
  return isLoggedIn() ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
