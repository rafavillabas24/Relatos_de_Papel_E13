import { useContext } from "react";
import { AuthContext } from "../context/auth";

// Acceso al contexto de autenticación desde cualquier componente.
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  }
  return context;
};
