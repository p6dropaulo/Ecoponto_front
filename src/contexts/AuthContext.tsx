import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AuthResponseDto, LoginDto, TipoUsuario } from "@/types";
import { api } from "@/lib/api";

interface AuthContextType {
  user: AuthResponseDto | null;
  login: (credentials: LoginDto) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isDoador: boolean;
  isAssociacao: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthResponseDto | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (credentials: LoginDto) => {
    const response = await api.post<AuthResponseDto>("/auth/login", credentials);
    const userData = response.data;
    
    localStorage.setItem("token", userData.token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isDoador = user?.tipoUsuario === "DOADOR";
  const isAssociacao = user?.tipoUsuario === "ASSOCIACAO";

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isDoador, isAssociacao }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
