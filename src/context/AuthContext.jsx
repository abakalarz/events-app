import { createContext, useState, useEffect } from "react";
import { apiRequest } from "../api/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) return;

    let ignore = false;

    async function loadUser() {
      try {
        const data = await apiRequest("/api/auth/profile");
        if (!ignore) setUser(data);
      } catch (err) {
        console.error(err.message);
      }
    }

    loadUser();
    return () => {
      ignore = true;
    };
  }, [token]);

  function logIn(newToken) {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  function logOut() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return <AuthContext.Provider value={{ token, user, logIn, logOut }}>{children}</AuthContext.Provider>;
}
