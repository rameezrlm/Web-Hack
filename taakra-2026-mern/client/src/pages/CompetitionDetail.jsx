import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import { useAuth } from "../state/auth.jsx";

export default function CompetitionDetail() {
  const { slug } = useParams();
  const { api, user } = useAuth();
  const [item, setItem] = useState(null);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get(`/api/competitions/${slug}`).then(r => setItem(r.data)).catch(e => setErr(e?.response?.data?.message || "Not found"));
  }, [slug]);

  async function register() {
    setMsg("");
    if (!user) return setMsg("Login first to register.");
    try {
      await api.post(`/api/registrations/${item._id}`);
      setMsg("Registered. Check your dashboard.");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Registration failed");
    }
  }

  if (err) return <div className="text-red-600 text-sm">{err}</div>;
  if (!item) return <div className="text-sm text-gray-600">Loading...</div>;

  return (
    <div className="grid gap-4">
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">{item.title}</h1>
            <div className="text-sm text-gray-600 mt-1">{item.category?.name}</div>
          </div>
          <button onClick={register} className="px-4 py-2 rounded-md bg-black text-white">Register</button>
        </div>
        {msg && <div className="mt-3 text-sm">{msg}</div>}
        <div className="mt-4 grid md:grid-cols-3 gap-3 text-sm">
          <div className="border rounded-lg p-3">
            <div className="text-gray-600 text-xs">Start</div>
            <div>{new Date(item.startDate).toLocaleDateString()}</div>
          </div>
          <div className="border rounded-lg p-3">
            <div className="text-gray-600 text-xs">Deadline</div>
            <div>{new Date(item.deadline).toLocaleDateString()}</div>
          </div>
          <div className="border rounded-lg p-3">
            <div className="text-gray-600 text-xs">Registrations</div>
            <div>{item.registrationCount}</div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Description</h2>
        <p className="mt-2 text-gray-700 whitespace-pre-wrap">{item.description || "No description yet."}</p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Rules</h2>
        <p className="mt-2 text-gray-700 whitespace-pre-wrap">{item.rules || "No rules yet."}</p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Prizes</h2>
        <p className="mt-2 text-gray-700 whitespace-pre-wrap">{item.prizes || "No prizes yet."}</p>
      </Card>

      <div className="text-sm">
        <Link to="/competitions" className="underline">Back to list</Link>
        <span className="mx-2">•</span>
        <Link to="/calendar" className="underline">Calendar view</Link>
      </div>
    </div>
  );
}
