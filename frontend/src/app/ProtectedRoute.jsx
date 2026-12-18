import { Navigate, Outlet, useLocation } from "react-router";

import { Spinner } from "../components/ui/Spinner";
import { useAuth } from "../features/auth/AuthContext";

export function ProtectedRoute() {
  const { user, isRestoring } = useAuth();
  const location = useLocation();

  if (isRestoring) return <Spinner />;
  // Remembers the page, so login can send the user back to it
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return <Outlet />;
}
