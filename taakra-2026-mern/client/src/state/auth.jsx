import React, { createContext, useContext, useMemo, useState } from "react";
import { createApi } from "../lib/api.js";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(localStorage.getItem("taakra_token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("taakra_user");
    return raw ? JSON.parse(raw) : null;
  });

  const api = useMemo(() => createApi(
    () => accessToken,
    async () => {
      // try refresh once
      try {
        const r = await fetch((import.meta.env.VITE_API_BASE || "http://localhost:5000") + "/api/auth/refresh", {
          method: "POST",
          credentials: "include"
        });
        if (!r.ok) throw new Error("refresh failed");
        const data = await r.json();
        setAccessToken(data.accessToken);
        localStorage.setItem("taakra_token", data.accessToken);
        setUser(data.user);
        localStorage.setItem("taakra_user", JSON.stringify(data.user));
      } catch {
        logout();
      }
    }
  ), [accessToken]);

  function loginOk(data) {
    setAccessToken(data.accessToken);
    localStorage.setItem("taakra_token", data.accessToken);
    setUser(data.user);
    localStorage.setItem("taakra_user", JSON.stringify(data.user));
  }

  async function logout() {
    try { await fetch((import.meta.env.VITE_API_BASE || "http://localhost:5000") + "/api/auth/logout", { method: "POST", credentials: "include" }); } catch {}
    setAccessToken("");
    setUser(null);
    localStorage.removeItem("taakra_token");
    localStorage.removeItem("taakra_user");
  }

  return (
    <AuthCtx.Provider value={{ api, accessToken, user, loginOk, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}
