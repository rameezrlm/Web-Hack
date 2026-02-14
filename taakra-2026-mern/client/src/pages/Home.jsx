import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import { useAuth } from "../state/auth.jsx";
import { 
  Snowflake, 
  Rocket, 
  ArrowRight, 
  Bot, 
  Trophy, 
  Sparkles,
  Zap 
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { user } = useAuth();
  const tickerText = "Taakra 2026 is Live!! • Join the Winter Challenge • Registration Open Now • ";

  return (
    /* Pulling the whole container up to touch navbar */
    <div className="pb-12 -mt-8 md:-mt-12"> 
      
      {/* --- Infinite Scroll Ticker (FULL SCREEN WIDTH) --- */}
      <div className="relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] w-screen overflow-hidden bg-sky-500 py-2 border-b border-sky-400 shadow-sm z-20">
        <div className="animate-ticker whitespace-nowrap flex items-center">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center text-white font-bold text-[13px] uppercase tracking-widest mx-4">
              <Zap size={14} className="mr-2 fill-white" />
              {tickerText}
            </span>
          ))}
        </div>
      </div>

      {/* Content Container */}
      <div className="pt-10 space-y-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* --- Hero Content --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-widest mb-4">
              <Snowflake size={14} className="animate-spin-slow" />
              Taakra 2026 Winter Edition
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
              Level up your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-sky-600">
                Competition Game
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
              Browse global competitions, track icy deadlines, and register in seconds with our specialized winter platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link 
                to="/competitions" 
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-sky-500 text-white font-bold shadow-lg shadow-sky-200 hover:bg-sky-600 hover:shadow-sky-300 transition-all transform hover:-translate-y-1"
              >
                Explore Events
                <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              
              {!user ? (
                <Link 
                  to="/login" 
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-slate-700 font-bold border-2 border-slate-100 hover:border-sky-200 hover:bg-sky-50 transition-all"
                >
                  Sign In
                </Link>
              ) : (
                <Link 
                  to="/dashboard" 
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-sky-600 font-bold border-2 border-sky-100 hover:bg-sky-50 transition-all"
                >
                  My Dashboard
                </Link>
              )}
            </div>
          </motion.div>

          {/* --- Feature Card (Right Side) --- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 text-sky-100 group-hover:text-sky-200 transition-colors duration-500">
                  <Snowflake size={200} />
              </div>

              <div className="relative z-10 space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-sky-500 flex items-center justify-center text-white shadow-lg shadow-sky-200">
                  <Sparkles size={28} />
                </div>
                
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Taakra AI Help</h2>
                  <p className="mt-2 text-slate-600 leading-relaxed">
                    Stuck on registration? Our specialized Winter AI is trained to help you find the right event and guide you through the rules.
                  </p>
                </div>

                <Link 
                  to="/chatbot" 
                  className="flex items-center gap-2 text-sky-600 font-bold hover:gap-3 transition-all"
                >
                  Try AI Chatbot <ArrowRight size={18} />
                </Link>

                <div className="pt-4 border-t border-sky-50 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-sky-200 flex items-center justify-center text-[10px] font-bold text-sky-700">
                        U{i}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 font-medium">
                    Join 500+ participants registered this week
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* --- Footer Quick Info --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-sky-100 shadow-sm">
            <div className="p-3 bg-sky-50 rounded-xl text-sky-500"><Trophy size={20} /></div>
            <div className="text-sm font-bold text-slate-700 tracking-tight">Top Competitions</div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-sky-100 shadow-sm">
            <div className="p-3 bg-sky-50 rounded-xl text-sky-500"><Bot size={20} /></div>
            <div className="text-sm font-bold text-slate-700 tracking-tight">AI Assistance</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}