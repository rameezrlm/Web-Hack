import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import OAuthCallback from "./pages/OAuthCallback.jsx";
import Competitions from "./pages/Competitions.jsx";
import CompetitionDetail from "./pages/CompetitionDetail.jsx";
import CalendarView from "./pages/CalendarView.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SupportChat from "./pages/SupportChat.jsx";
import Chatbot from "./pages/Chatbot.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminCompetitions from "./pages/admin/AdminCompetitions.jsx";
import AdminCategories from "./pages/admin/AdminCategories.jsx";
import AdminRegistrations from "./pages/admin/AdminRegistrations.jsx";
import AdminSupportMembers from "./pages/admin/AdminSupportMembers.jsx";
import { RequireAuth, RequireRole } from "./components/RequireAuth.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />

        <Route path="/competitions" element={<Competitions />} />
        <Route path="/competitions/:slug" element={<CompetitionDetail />} />
        <Route path="/calendar" element={<CalendarView />} />
        <Route path="/chatbot" element={<Chatbot />} />

        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/support" element={<RequireAuth><SupportChat /></RequireAuth>} />

        <Route path="/admin" element={<RequireRole roles={["admin","support"]}><AdminDashboard /></RequireRole>} />
        <Route path="/admin/competitions" element={<RequireRole roles={["admin","support"]}><AdminCompetitions /></RequireRole>} />
        <Route path="/admin/categories" element={<RequireRole roles={["admin"]}><AdminCategories /></RequireRole>} />
        <Route path="/admin/registrations" element={<RequireRole roles={["admin","support"]}><AdminRegistrations /></RequireRole>} />
        <Route path="/admin/support" element={<RequireRole roles={["admin"]}><AdminSupportMembers /></RequireRole>} />
      </Routes>
    </Layout>
  );
}
