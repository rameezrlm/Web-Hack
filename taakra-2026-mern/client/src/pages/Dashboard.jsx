import React, { useEffect, useState } from "react";
import Card from "../components/Card.jsx";
import { useAuth } from "../state/auth.jsx";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { api, user } = useAuth();
  const [regs, setRegs] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    api.get("/api/registrations/me/list")
      .then(r => setRegs(r.data))
      .catch(e => setErr(e?.response?.data?.message || "Failed to load registrations"));
  }, []);

  return (
    <div className="grid gap-4">
      <Card>
        <h2 className="text-xl font-semibold">Welcome, {user?.name}</h2>
        <div className="text-sm text-gray-600 mt-1">Role: {user?.role}</div>
        <div className="mt-3 flex gap-2">
          <Link to="/competitions" className="px-4 py-2 rounded-md border">Browse competitions</Link>
          <Link to="/support" className="px-4 py-2 rounded-md bg-black text-white">Contact support</Link>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold">My registered competitions</h3>
        {err && <div className="text-sm text-red-600 mt-2">{err}</div>}
        <div className="mt-3 grid gap-3">
          {regs.length === 0 && <div className="text-sm text-gray-600">No registrations yet.</div>}
          {regs.map(r => (
            <div key={r._id} className="border rounded-lg p-3">
              <div className="flex items-center justify-between gap-3">
                <Link to={`/competitions/${r.competition?.slug}`} className="font-semibold underline decoration-[color:var(--taakra)]/70">
                  {r.competition?.title}
                </Link>
                <div className="text-xs border rounded px-2 py-1">{r.status}</div>
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Deadline: {new Date(r.competition?.deadline).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
