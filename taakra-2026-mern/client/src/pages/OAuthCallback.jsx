import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import { useAuth } from "../state/auth.jsx";

export default function OAuthCallback() {
  const loc = useLocation();
  const nav = useNavigate();
  const { api, loginOk } = useAuth();

  useEffect(() => {
    const sp = new URLSearchParams(loc.search);
    const token = sp.get("token");
    if (!token) return;

    // Save token, then refresh to get user payload from cookie if needed
    localStorage.setItem("taakra_token", token);

    (async () => {
      try {
        const r = await api.post("/api/auth/refresh");
        loginOk(r.data);
      } catch {
        // fallback: stay logged in with token only
        loginOk({ accessToken: token, user: JSON.parse(localStorage.getItem("taakra_user") || "null") });
      }
      nav("/dashboard");
    })();
  }, [loc.search]);

  return (
    <div className="max-w-md">
      <Card>
        <h2 className="text-xl font-semibold">Signing you in...</h2>
        <p className="text-sm text-gray-600 mt-1">If this page stays for long, check server OAuth config.</p>
      </Card>
    </div>
  );
}
