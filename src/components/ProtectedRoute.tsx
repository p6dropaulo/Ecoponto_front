import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { TipoUsuario } from "@/types";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredType?: TipoUsuario;
}

export const ProtectedRoute = ({ children, requiredType }: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredType && user?.tipoUsuario !== requiredType) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
