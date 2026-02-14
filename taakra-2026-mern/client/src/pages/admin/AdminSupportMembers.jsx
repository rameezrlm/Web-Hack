import React, { useEffect, useState } from "react";
import Card from "../../components/Card.jsx";
import { useAuth } from "../../state/auth.jsx";
import AdminNav from "./AdminNav.jsx";

export default function AdminSupportMembers() {
  const { api } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  async function load() {
    const r = await api.get("/api/admin/support");
    setItems(r.data);
  }

  useEffect(() => { load(); }, []);

  async function add() {
    setMsg("");
    try {
      await api.post("/api/admin/support", form);
      setForm({ name:"", email:"", password:"" });
      setMsg("Created");
      load();
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    }
  }

  async function del(id) {
    await api.delete(`/api/admin/support/${id}`);
    load();
  }

  return (
    <div>
      <AdminNav />
      <Card>
        <h2 className="text-xl font-semibold">Support members (admin only)</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-2">
          <input className="border rounded-md px-3 py-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
          <input className="border rounded-md px-3 py-2" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})}/>
          <input className="border rounded-md px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}/>
        </div>
        <button onClick={add} className="mt-3 bg-black text-white rounded-md px-4 py-2">Add support member</button>
        {msg && <div className="text-sm mt-2">{msg}</div>}

        <div className="mt-4 grid gap-2">
          {items.map(u => (
            <div key={u._id} className="border rounded-lg p-2 flex justify-between items-center">
              <div>
                <div className="font-semibold">{u.name}</div>
                <div className="text-xs text-gray-600">{u.email}</div>
              </div>
              <button onClick={()=>del(u._id)} className="text-sm border rounded-md px-3 py-1 hover:bg-gray-50">Remove</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
