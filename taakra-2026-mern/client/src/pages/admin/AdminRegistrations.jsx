import React, { useEffect, useState } from "react";
import Card from "../../components/Card.jsx";
import { useAuth } from "../../state/auth.jsx";
import AdminNav from "./AdminNav.jsx";

export default function AdminRegistrations() {
  const { api } = useAuth();
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const r = await api.get("/api/registrations/admin/pending");
    setItems(r.data);
  }

  useEffect(() => { load(); }, []);

  async function setStatus(id, status) {
    setMsg("");
    await api.put(`/api/registrations/admin/${id}/status`, { status });
    setMsg("Updated");
    load();
  }

  return (
    <div>
      <AdminNav />
      <Card>
        <h2 className="text-xl font-semibold">Pending registrations</h2>
        {msg && <div className="text-sm mt-2">{msg}</div>}
        <div className="mt-4 grid gap-2">
          {items.length === 0 && <div className="text-sm text-gray-600">No pending items.</div>}
          {items.map(r => (
            <div key={r._id} className="border rounded-lg p-3">
              <div className="font-semibold">{r.competition?.title}</div>
              <div className="text-sm text-gray-600 mt-1">User: {r.user?.name} ({r.user?.email})</div>
              <div className="mt-2 flex gap-2">
                <button onClick={()=>setStatus(r._id, "approved")} className="bg-black text-white rounded-md px-3 py-1 text-sm">Approve</button>
                <button onClick={()=>setStatus(r._id, "rejected")} className="border rounded-md px-3 py-1 text-sm">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
