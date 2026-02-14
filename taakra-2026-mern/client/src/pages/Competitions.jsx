import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import { useAuth } from "../state/auth.jsx";

export default function Competitions() {
  const { api } = useAuth();
  const [cats, setCats] = useState([]);
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("new");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/api/categories").then(r => setCats(r.data)).catch(()=>{});
  }, []);

  const params = useMemo(() => {
    const p = {};
    if (q) p.q = q;
    if (category) p.category = category;
    if (from) p.from = from;
    if (to) p.to = to;
    if (sort) p.sort = sort === "new" ? "" : sort;
    return p;
  }, [q, category, sort, from, to]);

  useEffect(() => {
    setLoading(true);
    api.get("/api/competitions", { params }).then(r => setItems(r.data)).finally(()=>setLoading(false));
  }, [JSON.stringify(params)]);

  return (
    <div>
      <div className="flex items-end gap-3 flex-wrap">
        <div className="flex-1 min-w-[240px]">
          <label className="text-sm text-gray-600">Search</label>
          <input className="border rounded-md px-3 py-2 w-full" value={q} onChange={(e)=>setQ(e.target.value)} placeholder="title, rules, description..." />
        </div>

        <div>
          <label className="text-sm text-gray-600">Category</label>
          <select className="border rounded-md px-3 py-2" value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value="programming">Programming</option>
            <option value="gaming">Gaming</option>

            {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-600">Sort</label>
          <select className="border rounded-md px-3 py-2" value={sort} onChange={(e)=>setSort(e.target.value)}>
            <option value="new">New</option>
            <option value="most">Most registrations</option>
            <option value="trending">Trending</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-600">From</label>
          <input type="date" className="border rounded-md px-3 py-2" value={from} onChange={(e)=>setFrom(e.target.value)} />
        </div>
        <div>
          <label className="text-sm text-gray-600">To</label>
          <input type="date" className="border rounded-md px-3 py-2" value={to} onChange={(e)=>setTo(e.target.value)} />
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {loading && <div className="text-sm text-gray-600">Loading...</div>}
        {!loading && items.length === 0 && <div className="text-sm text-gray-600">No competitions found.</div>}

        {items.map(it => (
          <Card key={it._id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link to={`/competitions/${it.slug}`} className="text-lg font-semibold underline decoration-[color:var(--taakra)]/70">
                  {it.title}
                </Link>
                <div className="text-sm text-gray-600 mt-1">{it.category?.name}</div>
              </div>
              <div className="text-xs text-gray-700 border rounded px-2 py-1">
                {it.registrationCount} regs
              </div>
            </div>

            <div className="mt-2 text-sm text-gray-700 line-clamp-3">{it.description || it.rules || "No description yet."}</div>

            <div className="mt-3 text-xs text-gray-600">
              Deadline: {new Date(it.deadline).toLocaleDateString()}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
