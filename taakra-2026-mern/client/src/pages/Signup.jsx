import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { 
  User, 
  Mail, 
  Lock, 
  ArrowRight, 
  Sparkles, 
  AlertCircle,
  CheckCircle2
} from "lucide-react";

export default function Signup() {
  const nav = useNavigate();
  const { api, loginOk } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const r = await api.post("/api/auth/signup", { name, email, password });
      loginOk(r.data);
      nav("/dashboard");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Signup failed");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-12 font-sans bg-gradient-to-b from-sky-50/50 to-white">
      <div className="w-full max-w-md relative mt-8">
        
        {/* --- Decorative Header Icon --- */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-white p-3 rounded-full border-2 border-sky-100 shadow-lg shadow-sky-100/50">
            <Sparkles className="text-sky-400 w-8 h-8 fill-sky-50" />
          </div>
        </div>

        {/* --- Main Ice Block Card --- */}
        <div className="bg-white relative z-10 rounded-3xl shadow-2xl shadow-sky-100/70 border border-sky-100 overflow-hidden p-8 pt-16">
          
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-slate-800">Create Account</h2>
            <p className="text-sm text-slate-500 font-medium mt-2">
              Join the Taakra community today
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-5">
            
            {/* Name Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 ml-3 uppercase tracking-wide">Full Name</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors">
                  <User size={20} />
                </div>
                <input 
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400 transition-all" 
                  placeholder="John Doe" 
                  value={name} 
                  onChange={(e)=>setName(e.target.value)} 
                />
              </div>
            </div>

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
              
              {/* Password Requirement Hint */}
              <div className="flex items-start gap-2 mt-2 px-1">
                <CheckCircle2 size={14} className="text-sky-500 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-slate-500 leading-tight">
                  Must include uppercase, lowercase, and a number.
                </p>
              </div>
            </div>

            {/* Error Message */}
            {err && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50/50 text-red-600 text-sm border border-red-100 animate-shake">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span className="font-medium">{err}</span>
              </div>
            )}

            {/* Submit Button */}
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-600 to-sky-500 bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-white font-bold shadow-lg shadow-sky-200/50 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 text-lg">
              Sign Up <ArrowRight size={20} />
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            Already have an account?{" "}
            <Link className="text-sky-600 font-bold hover:text-sky-700 hover:underline decoration-2 underline-offset-4 transition-all" to="/login">
              Login here
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}