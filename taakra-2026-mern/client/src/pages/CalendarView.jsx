import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Snowflake,
  ArrowRight
} from "lucide-react";

// --- Utility Functions ---
function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function endOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}
function isToday(date) {
  const today = new Date();
  return date && 
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();
}

// --- Components ---

export default function CalendarView() {
  const { api } = useAuth();
  const [month, setMonth] = useState(() => new Date());
  const [items, setItems] = useState([]);
  const [direction, setDirection] = useState(0); // For slide animation

  useEffect(() => {
    api.get("/api/competitions").then(r => setItems(r.data)).catch(()=>{});
  }, [api]);

  const days = useMemo(() => {
    const first = startOfMonth(month);
    const last = endOfMonth(month);
    const startDay = first.getDay(); // 0 Sun
    const total = last.getDate();
    const cells = [];
    
    // Fill previous month padding
    for (let i = 0; i < startDay; i++) cells.push(null);
    // Fill current month
    for (let d = 1; d <= total; d++) cells.push(new Date(month.getFullYear(), month.getMonth(), d));
    
    return cells;
  }, [month]);

  function prev() {
    setDirection(-1);
    setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1));
  }
  function next() {
    setDirection(1);
    setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1));
  }

  function competitionsOn(day) {
    if (!day) return [];
    const ds = day.toISOString().slice(0, 10);
    return items.filter(it => new Date(it.deadline).toISOString().slice(0, 10) === ds);
  }

  // Animation Variants
  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 20 : -20, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -20 : 20, opacity: 0 }),
  };

  return (
    <div className="max-w-6xl mx-auto p-2 space-y-8">
      
      {/* --- Calendar Header --- */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
            <div className="p-3 bg-sky-100 rounded-xl text-sky-600">
                <Snowflake size={24} />
            </div>
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Events Calendar</h2>
                <p className="text-sm text-slate-500">Manage deadlines and schedules</p>
            </div>
        </div>

        <div className="flex items-center gap-1 bg-white p-1 rounded-2xl shadow-sm border border-sky-100">
          <button 
            onClick={prev} 
            className="p-2 hover:bg-sky-50 text-slate-400 hover:text-sky-600 rounded-xl transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="w-48 text-center font-semibold text-slate-700 select-none">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.span
                key={month.toISOString()}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                custom={direction}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {month.toLocaleString(undefined, { month: "long", year: "numeric" })}
              </motion.span>
            </AnimatePresence>
          </div>

          <button 
            onClick={next} 
            className="p-2 hover:bg-sky-50 text-slate-400 hover:text-sky-600 rounded-xl transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* --- Calendar Grid --- */}
      <div className="bg-white rounded-3xl shadow-xl shadow-sky-100/50 border border-sky-100 overflow-hidden">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-sky-50 bg-sky-50/30">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="py-4 text-center text-xs font-semibold text-sky-900/60 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Days Cells */}
        <div className="grid grid-cols-7 min-h-[500px] auto-rows-fr divide-x divide-sky-50 bg-white">
            {/* We create a row wrapper to handle horizontal dividers naturally via grid if needed, 
                but standard grid gap/divide works best. */}
            {days.map((day, idx) => {
                const comps = competitionsOn(day);
                const isCurrentDay = isToday(day);
                
                return (
                <div 
                    key={idx} 
                    className={`
                        relative flex flex-col p-2 h-32 transition-colors border-b border-sky-50
                        ${!day ? 'bg-slate-50/50' : 'hover:bg-sky-50/20'}
                    `}
                >
                    {day && (
                    <>
                        {/* Date Number */}
                        <span 
                            className={`
                                text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mb-2
                                ${isCurrentDay 
                                    ? 'bg-sky-500 text-white shadow-md shadow-sky-200' 
                                    : 'text-slate-500'
                                }
                            `}
                        >
                            {day.getDate()}
                        </span>

                        {/* Events List */}
                        <div className="flex-1 flex flex-col gap-1 overflow-y-auto no-scrollbar">
                        {comps.slice(0, 3).map((c) => (
                            <Link
                            key={c._id}
                            to={`/competitions/${c.slug}`}
                            className="group flex items-center gap-1.5 px-2 py-1 rounded-md bg-sky-50 border border-sky-100 hover:border-sky-300 transition-all"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-sky-400 group-hover:bg-sky-600 transition-colors" />
                                <span className="text-[10px] font-medium text-sky-800 truncate leading-tight">
                                    {c.title}
                                </span>
                            </Link>
                        ))}
                        {comps.length > 3 && (
                            <span className="text-[10px] text-slate-400 pl-1 font-medium">
                            +{comps.length - 3} more
                            </span>
                        )}
                        </div>
                    </>
                    )}
                </div>
                );
            })}
        </div>
      </div>

      {/* --- Agenda Section --- */}
      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6 text-slate-800">
            <CalendarIcon className="text-sky-500" size={20} />
            <h3 className="text-lg font-bold">Upcoming Agenda</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.length === 0 && (
              <div className="col-span-full py-8 text-center text-slate-400 italic bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  No upcoming deadlines found.
              </div>
          )}
          {items
            .slice()
            .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
            .slice(0, 12)
            .map((it, i) => (
              <motion.div
                key={it._id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                  <Link 
                    to={`/competitions/${it.slug}`}
                    className="block group h-full bg-white hover:bg-gradient-to-br hover:from-white hover:to-sky-50 p-4 rounded-2xl border border-slate-100 hover:border-sky-200 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold px-2 py-1 rounded-full bg-sky-100 text-sky-700 border border-sky-200">
                            Deadline
                        </span>
                        <ArrowRight size={16} className="text-slate-300 group-hover:text-sky-500 transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                    
                    <h4 className="font-semibold text-slate-800 group-hover:text-sky-700 line-clamp-2 mb-3">
                        {it.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-auto pt-3 border-t border-slate-50">
                        <Clock size={14} className="text-sky-400" />
                        <span>{new Date(it.deadline).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    </div>
                  </Link>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
}