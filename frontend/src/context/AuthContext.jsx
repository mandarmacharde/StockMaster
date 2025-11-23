import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { login as apiLogin, register as apiRegister } from "../api/auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token && !user) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) setUser(JSON.parse(storedUser));
    }
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await apiLogin({ email, password });
      const t = data?.data?.token;
      const u = data?.data?.user;
      if (t) localStorage.setItem("token", t);
      if (u) localStorage.setItem("user", JSON.stringify(u));
      setToken(t);
      setUser(u);
      return true;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    try {
      const { data } = await apiRegister({ name, email, password });
      if (!data?.success && data?.message) {
        throw new Error(data.message);
      }
      const t = data?.data?.token;
      const u = data?.data?.user;
      if (t) localStorage.setItem("token", t);
      if (u) localStorage.setItem("user", JSON.stringify(u));
      setToken(t);
      setUser(u);
      return true;
    } catch (err) {
      throw err;
    } finally { 
      setLoading(false); 
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, token, login, logout, signup, loading }), [user, token, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
