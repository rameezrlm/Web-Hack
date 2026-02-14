import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../state/auth.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Snowflake, 
  MessageSquare,
  Loader2 
} from "lucide-react";

export default function Chatbot() {
  const { api } = useAuth();
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi, I am Taakra AI. Ask me about competitions, deadlines, and registration." }
  ]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Ref for auto-scrolling to bottom
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  async function send() {
    const t = text.trim();
    if (!t || loading) return;
    setText("");
    setMessages(prev => [...prev, { role: "user", text: t }]);
    setLoading(true);
    try {
      const r = await api.post("/api/chatbot/ask", { message: t });
      // Small artificial delay to make the animation feel natural if API is too fast
      setMessages(prev => [...prev, { role: "assistant", text: r.data.reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", text: e?.response?.data?.message || "I'm having trouble connecting to the server right now." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Main Chat Container */}
      <div className="bg-white rounded-3xl shadow-2xl shadow-sky-100 border border-sky-100 overflow-hidden flex flex-col h-[600px]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-50 to-white p-4 border-b border-sky-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sky-500 rounded-xl text-white shadow-lg shadow-sky-200">
              <Bot size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                Taakra AI <Sparkles size={14} className="text-sky-400" />
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <p className="text-xs text-slate-500 font-medium">Online & Ready</p>
              </div>
            </div>
          </div>
          <Snowflake className="text-sky-100 animate-spin-slow" size={40} />
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/30 scroll-smooth custom-scrollbar">
          {messages.map((m, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex w-full ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex max-w-[80%] gap-3 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                
                {/* Avatar */}
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1
                  ${m.role === "user" ? "bg-sky-100 text-sky-600" : "bg-white border border-sky-100 text-sky-500"}
                `}>
                  {m.role === "user" ? <User size={16} /> : <Snowflake size={16} />}
                </div>

                {/* Bubble */}
                <div className={`
                  p-3.5 px-5 text-sm leading-relaxed shadow-sm
                  ${m.role === "user" 
                    ? "bg-gradient-to-br from-sky-500 to-sky-600 text-white rounded-2xl rounded-tr-none" 
                    : "bg-white border border-sky-100 text-slate-700 rounded-2xl rounded-tl-none"}
                `}>
                  {m.text}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Loading Indicator */}
          <AnimatePresence>
            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-start w-full"
              >
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-white border border-sky-100 text-sky-500 flex items-center justify-center mt-1">
                    <Loader2 size={16} className="animate-spin" />
                  </div>
                  <div className="bg-white border border-sky-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce"></span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-sky-50">
          <div className="relative flex items-center gap-2">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
               <MessageSquare size={18} />
            </div>
            
            <input 
              className="w-full bg-slate-50 border border-slate-200 text-slate-700 placeholder-slate-400 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300 transition-all"
              value={text} 
              onChange={(e)=>setText(e.target.value)} 
              placeholder="Ask about Taakra competitions..." 
              onKeyDown={(e)=>{ if(e.key==="Enter") send(); }} 
            />
            
            <button 
              onClick={send} 
              disabled={loading || !text.trim()}
              className={`
                p-3 rounded-xl transition-all duration-200 flex items-center justify-center
                ${!text.trim() || loading 
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                  : "bg-sky-500 text-white hover:bg-sky-600 hover:shadow-md hover:shadow-sky-200 active:scale-95"}
              `}
            >
              <Send size={20} />
            </button>
          </div>
          
          <div className="mt-3 text-center">
            <p className="text-[10px] text-slate-400">
              AI can make mistakes. Please check critical deadlines on the Events page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}