import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { API_BASE } from "../lib/api.js";
import { Mail, Lock, ArrowRight, AlertCircle } from "lucide-react";

// Inline SVG for a Snowman graphic to ensure it loads without external assets
const SnowmanGraphic = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="18" r="5" className="fill-slate-50 stroke-sky-200" />
    <circle cx="12" cy="9" r="3.5" className="fill-white stroke-sky-200" />
    <path d="M14.5 9a2.5 2.5 0 0 1-5 0" className="fill-orange-300 stroke-orange-400" /> {/* Nose */}
    <circle cx="10.5" cy="8" r="0.5" fill="currentColor" className="text-slate-700" /> {/* Eye */}
    <circle cx="13.5" cy="8" r="0.5" fill="currentColor" className="text-slate-700" /> {/* Eye */}
    <path d="M12 5.5v-2h-1" stroke="currentColor" className="text-slate-700" /> {/* Hat base */}
    <rect x="10" y="1.5" width="4" height="3" fill="currentColor" className="text-slate-700" /> {/* Hat top */}
    <path d="M8.5 18c-1.5-1-2.5-2.5-2.5-4.5" stroke="currentColor" className="text-slate-400" /> {/* Arm */}
    <path d="M15.5 18c1.5-1 2.5-2.5 2.5-4.5" stroke="currentColor" className="text-slate-400" /> {/* Arm */}
  </svg>
);

// Inline SVG for Google Logo
const GoogleLogo = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default function Login() {
  const nav = useNavigate();
  const { api, loginOk } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const r = await api.post("/api/auth/login", { email, password });
      loginOk(r.data);
      nav("/dashboard");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Login failed");
    }
  }

  function googleLogin() {
    window.location.href = API_BASE + "/api/auth/google";
  }

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-12 font-sans bg-gradient-to-b from-sky-50/50 to-white">
      <div className="w-full max-w-md relative mt-8">
        
        {/* --- Snowman Overlay Graphic --- */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-white p-2 rounded-full border-2 border-sky-100 shadow-lg shadow-sky-100/50">
            <SnowmanGraphic className="w-16 h-16" />
          </div>
        </div>

        {/* --- Main Ice Block Card --- */}
        <div className="bg-white relative z-10 rounded-3xl shadow-2xl shadow-sky-100/70 border border-sky-100 overflow-hidden p-8 pt-16">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-slate-800">Member Login</h2>
            <p className="text-sm text-slate-500 font-medium mt-2 px-6 leading-relaxed">
              Same login for users, admins, and support. Role is automatic.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-5">
            
            {/* Email Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 ml-3 uppercase tracking-wide">Email</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400 transition-all" 
                  placeholder="name@example.com" 
                  value={email} 
                  onChange={(e)=>setEmail(e.target.value)} 
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1">
               <label className="text-xs font-bold text-slate-600 ml-3 uppercase tracking-wide">Password</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400 transition-all" 
                  placeholder="••••••••" 
                  type="password" 
                  value={password} 
                  onChange={(e)=>setPassword(e.target.value)} 
                />
              </div>
            </div>

            {/* Error Alert */}
            {err && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50/50 text-red-600 text-sm border border-red-100 animate-shake">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span className="font-medium">{err}</span>
              </div>
            )}

            {/* Submit Button (Frozen Gradient) */}
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-600 to-sky-500 bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-white font-bold shadow-lg shadow-sky-200/50 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 text-lg">
              Sign In <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest">
              <span className="bg-white px-4 text-slate-400 font-semibold">Or continue with</span>
            </div>
          </div>

          {/* Google Button */}
          <button 
            onClick={googleLogin} 
            className="w-full py-3.5 rounded-2xl bg-white border-2 border-slate-100 text-slate-700 font-bold hover:bg-sky-50/50 hover:border-sky-200 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
          >
            <GoogleLogo />
            Google
          </button>

          {/* Footer */}
          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            Don't have an account?{" "}
            <Link className="text-sky-600 font-bold hover:text-sky-700 hover:underline decoration-2 underline-offset-4 transition-all" to="/signup">
              Create Account
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}