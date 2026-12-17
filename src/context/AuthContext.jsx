import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  function logIn(newToken) {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  function logOut() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return <AuthContext.Provider value={{ token, logIn, logOut }}>{children}</AuthContext.Provider>;
}
