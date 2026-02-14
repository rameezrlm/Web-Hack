import React, { useEffect, useState } from "react";
import Card from "../../components/Card.jsx";
import { useAuth } from "../../state/auth.jsx";
import AdminNav from "./AdminNav.jsx";

export default function AdminDashboard() {
  const { api } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/api/admin/stats").then(r => setStats(r.data)).catch(()=>{});
  }, []);

  return (
    <div>
      <AdminNav />
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <div className="text-xs text-gray-600">Users</div>
          <div className="text-2xl font-semibold">{stats?.totalUsers ?? "-"}</div>
        </Card>
        <Card>
          <div className="text-xs text-gray-600">Competitions</div>
          <div className="text-2xl font-semibold">{stats?.totalCompetitions ?? "-"}</div>
        </Card>
        <Card>
          <div className="text-xs text-gray-600">Registrations</div>
          <div className="text-2xl font-semibold">{stats?.totalRegistrations ?? "-"}</div>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <h3 className="text-lg font-semibold">Top competitions</h3>
          <div className="mt-3 grid gap-2">
            {(stats?.topCompetitions || []).map(c => (
              <div key={c.slug} className="flex justify-between border rounded-lg p-2 text-sm">
                <div>{c.title}</div>
                <div className="text-gray-600">{c.registrationCount}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
