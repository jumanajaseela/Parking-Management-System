// src/contexts/AuthContext.jsx - FINAL FIXED VERSION
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Load user on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      axios.get("/api/auth/me")
        .then((res) => {
          // ✅ support both formats
          setUser(res.data.user || res.data);
        })
        .catch(() => {
          // ❌ invalid token → clear
          localStorage.removeItem("token");
          delete axios.defaults.headers.common["Authorization"];
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // ✅ LOGIN FUNCTION (USED IN Login.jsx)
  const login = async (credentials) => {
    const res = await axios.post("/api/auth/login", credentials);


    // ✅ Save token
    localStorage.setItem("token", res.data.token);

    // ✅ Set axios header
    axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;

    // ✅ Handle both backend formats
    const loggedUser = {
      role: res.data.role
    };

    setUser(loggedUser);

    return {
      ...res.data,
      user: loggedUser
    };
  };

  // ✅ LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ✅ Custom hook
export const useAuth = () => useContext(AuthContext);