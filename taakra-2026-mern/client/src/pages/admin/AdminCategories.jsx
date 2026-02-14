import React, { useEffect, useState } from "react";
import Card from "../../components/Card.jsx";
import { useAuth } from "../../state/auth.jsx";
import AdminNav from "./AdminNav.jsx";

export default function AdminCategories() {
  const { api } = useAuth();
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    const r = await api.get("/api/categories");
    setItems(r.data);
  }

  useEffect(() => { load(); }, []);

  async function add() {
    setMsg("");
    try {
      await api.post("/api/categories", { name });
      setName("");
      setMsg("Added");
      load();
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    }
  }

  async function del(id) {
    await api.delete(`/api/categories/${id}`);
    load();
  }

  return (
    <div>
      <AdminNav />
      <Card>
        <h2 className="text-xl font-semibold">Categories (admin only)</h2>

        <div className="mt-4 flex gap-2">
          <input className="border rounded-md px-3 py-2 flex-1" value={name} onChange={(e)=>setName(e.target.value)} placeholder="New category name" />
          <button onClick={add} className="bg-black text-white rounded-md px-4 py-2">Add</button>
        </div>
        {msg && <div className="text-sm mt-2">{msg}</div>}

        <div className="mt-4 grid gap-2">
          {items.map(c => (
            <div key={c._id} className="flex justify-between items-center border rounded-lg p-2">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-gray-600">{c.slug}</div>
              </div>
              <button onClick={()=>del(c._id)} className="text-sm border rounded-md px-3 py-1 hover:bg-gray-50">Delete</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
