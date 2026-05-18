import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import * as authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const savedToken = localStorage.getItem("token");

  const [token, setToken] = useState(savedToken);
  const [user, setUser] = useState(
    savedToken ? jwtDecode(savedToken) : null
  );

  async function login(username, password) {
    const data = await authService.login(username, password);

    localStorage.setItem("token", data.token);

    setToken(data.token);
    setUser(jwtDecode(data.token));
  }
  
  async function register(username, password) {
    const data = await authService.register(username, password);

    localStorage.setItem("token", data.token);

    setToken(data.token);
    setUser(jwtDecode(data.token));
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
