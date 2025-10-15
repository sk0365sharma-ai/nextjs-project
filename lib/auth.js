// context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import API from "../lib/api";
import Cookies from "js-cookie";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const s = localStorage.getItem("user");
    if (s) setUser(JSON.parse(s));
  }, []);

  const login = async (email, password) => {
    const { data } = await API.post("/auth/login", { email, password });

     localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    Cookies.set("token", data.token, { expires: 7 });
    Cookies.set("user", JSON.stringify(data.user));

    setUser(data.user);

   if (data.user.role === "vendor") router.push("/vendor");
    else if (data.user.role === "admin") router.push("/admin/dashboard");
    else router.push("/"); 
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    Cookies.remove("token");
    Cookies.remove("user");
    setUser(null);
    router.push("/login");
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
