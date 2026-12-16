import { useEffect, useState } from "react";
import { AuthContext } from "./auth";
import { users } from "../data/mockData";

const STORAGE_KEY = "relatos-de-papel-user";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  // Mantiene la sesión al recargar la página.
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  // Simula la llamada al back-end: devuelve true si las credenciales coinciden.
  const login = (email, password) => {
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );
    if (!found) return false;

    // eslint-disable-next-line no-unused-vars
    const { password: _password, ...safeUser } = found;
    setUser(safeUser);
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
