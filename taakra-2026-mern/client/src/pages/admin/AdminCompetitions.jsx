import React, { useEffect, useState } from "react";
import Card from "../../components/Card.jsx";
import { useAuth } from "../../state/auth.jsx";
import AdminNav from "./AdminNav.jsx";

export default function AdminCompetitions() {
  const { api } = useAuth();
  const [cats, setCats] = useState([]);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    categoryId: "",
    startDate: "",
    deadline: "",
    description: "",
    rules: "",
    prizes: "",
    isTrending: false
  });
  const [msg, setMsg] = useState("");

  async function load() {
    const [c, it] = await Promise.all([
      api.get("/api/categories"),
      api.get("/api/competitions")
    ]);
    setCats(c.data);
    setItems(it.data);
  }

  useEffect(() => { load(); }, []);

  async function add() {
    setMsg("");
    try {
      await api.post("/api/competitions", form);
      setMsg("Added");
      setForm({ title:"", categoryId:"", startDate:"", deadline:"", description:"", rules:"", prizes:"", isTrending:false });
      load();
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    }
  }

  async function del(id) {
    await api.delete(`/api/competitions/${id}`);
    load();
  }

  return (
    <div>
      <AdminNav />
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h2 className="text-xl font-semibold">Add competition</h2>
          <div className="mt-4 grid gap-2">
            <input className="border rounded-md px-3 py-2" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})}/>
            <select className="border rounded-md px-3 py-2" value={form.categoryId} onChange={(e)=>setForm({...form, categoryId:e.target.value})}>
              <option value="">Select category</option>
              {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" className="border rounded-md px-3 py-2" value={form.startDate} onChange={(e)=>setForm({...form, startDate:e.target.value})}/>
              <input type="date" className="border rounded-md px-3 py-2" value={form.deadline} onChange={(e)=>setForm({...form, deadline:e.target.value})}/>
            </div>
            <textarea className="border rounded-md px-3 py-2" placeholder="Description" rows="3" value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})}/>
            <textarea className="border rounded-md px-3 py-2" placeholder="Rules" rows="3" value={form.rules} onChange={(e)=>setForm({...form, rules:e.target.value})}/>
            <textarea className="border rounded-md px-3 py-2" placeholder="Prizes" rows="2" value={form.prizes} onChange={(e)=>setForm({...form, prizes:e.target.value})}/>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isTrending} onChange={(e)=>setForm({...form, isTrending:e.target.checked})}/>
              Trending
            </label>
            {msg && <div className="text-sm">{msg}</div>}
            <button onClick={add} className="bg-black text-white rounded-md px-4 py-2">Create</button>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">All competitions</h2>
          <div className="mt-3 grid gap-2 max-h-[520px] overflow-auto">
            {items.map(it => (
              <div key={it._id} className="border rounded-lg p-2 flex justify-between gap-3">
                <div>
                  <div className="font-semibold">{it.title}</div>
                  <div className="text-xs text-gray-600">Regs: {it.registrationCount} • Deadline: {new Date(it.deadline).toLocaleDateString()}</div>
                </div>
                <button onClick={()=>del(it._id)} className="text-sm border rounded-md px-3 py-1 hover:bg-gray-50">Delete</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
