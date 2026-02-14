import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { 
  Snowflake, 
  Trophy, 
  Calendar, 
  Bot, 
  LayoutDashboard, 
  ShieldCheck, 
  LogOut, 
  LogIn,
  Menu
} from "lucide-react";

// --- NavItem Component ---
function NavItem({ to, icon: Icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200
        ${isActive 
          ? "bg-white text-sky-600 shadow-sm" 
          : "text-sky-50 hover:bg-white/10 hover:text-white"
        }`
      }
    >
      {Icon && <Icon size={16} className="opacity-90" />}
      <span>{children}</span>
    </NavLink>
  );
}

// --- Main Layout ---
export default function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/30 via-white to-white font-sans text-slate-800 flex flex-col">
      
      {/* --- Sticky Sky Blue Header --- */}
      <header className="sticky top-0 z-50 w-full bg-sky-500 shadow-md shadow-sky-200/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-white p-1.5 rounded-lg text-sky-500 group-hover:rotate-180 transition-transform duration-700 shadow-sm">
              <Snowflake size={20} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-lg tracking-tight text-white group-hover:text-sky-50 transition-colors">
                Taakra
              </span>
              <span className="text-[10px] font-bold text-sky-100 uppercase tracking-widest opacity-80">
                2026
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <NavItem to="/competitions" icon={Trophy}>Competitions</NavItem>
            <NavItem to="/calendar" icon={Calendar}>Calendar</NavItem>
            <NavItem to="/chatbot" icon={Bot}>AI Help</NavItem>
            
            <div className="w-px h-6 bg-sky-400 mx-2" /> {/* Divider */}

            {user ? (
              <>
                <NavItem to="/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>
                {(user.role === "admin" || user.role === "support") && (
                  <NavItem to="/admin" icon={ShieldCheck}>Admin</NavItem>
                )}
                
                <button 
                  onClick={logout} 
                  className="ml-2 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-sky-50 border border-sky-400 hover:bg-sky-600 hover:text-white hover:border-sky-300 transition-all"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link 
                to="/login"
                className="ml-2 flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold text-sky-600 bg-white shadow-md shadow-sky-900/10 hover:bg-sky-50 transition-all transform hover:-translate-y-0.5"
              >
                <LogIn size={16} />
                <span>Login</span>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-sky-100 hover:bg-sky-600 rounded-lg transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 md:py-12">
        {children} 
        {/* <Outlet /> if using nested routes */}
      </main>

      {/* --- Footer --- */}
      <footer className="border-t border-sky-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-2 opacity-80">
              <Snowflake size={16} className="text-sky-400" />
              <span className="font-semibold text-slate-700">Taakra 2026</span>
            </div>

            <div className="text-xs text-slate-500 flex flex-wrap justify-center gap-4">
              <span>Winter Minimal Theme</span>
              <span className="w-1 h-4 border-r border-slate-300 hidden md:block" />
              <Link to="#" className="hover:text-sky-600 transition-colors">Privacy</Link>
              <Link to="#" className="hover:text-sky-600 transition-colors">Terms</Link>
              <Link to="/support" className="hover:text-sky-600 transition-colors">Support</Link>
            </div>

            <div className="text-[10px] text-slate-400">
              &copy; 2026 Taakra Events. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}