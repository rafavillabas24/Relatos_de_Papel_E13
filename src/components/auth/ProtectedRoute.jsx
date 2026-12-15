import { Navigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";

// Envuelve una vista que requiere sesión iniciada; si no la hay, redirige a /login.
export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
