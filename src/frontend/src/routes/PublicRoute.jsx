import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME } from "@/constants/roles";

// Keeps signed-in users away from the login and register pages
export default function PublicRoute() {
  const { isAuthenticated, user, mustChangePassword } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={mustChangePassword ? "/change-password" : ROLE_HOME[user.role]} replace />;
  }
  return <Outlet />;
}
