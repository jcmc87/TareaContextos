import { createContext, useContext, useState } from "react";

// ── Tipos ─────────────────────────────────────────────────────────────────────

export type Role = "admin" | "common";

type AuthContextType = {
  role: Role | null;
  isAuthenticated: boolean;
  login: (selectedRole: Role) => void;
  logout: () => void;
};

// ── 1. Definir el contexto ────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null);

// ── 2. Hook personalizado ─────────────────────────────────────────────────────

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};

// ── 3. Definición del Context Provider ───────────────────────────────────────

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<Role | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const login = (selectedRole: Role) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setRole(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ role, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};