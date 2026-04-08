import { Navigate } from "react-router-dom";
import { useAuth } from "../../app/AuthContext";

export const RoleRedirect = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "admin") {
    return <Navigate to="/admin/bookings" replace />;
  }

  if (user.role === "electrician") {
    return <Navigate to="/electrician/jobs" replace />;
  }

  return <Navigate to="/history" replace />;
};
