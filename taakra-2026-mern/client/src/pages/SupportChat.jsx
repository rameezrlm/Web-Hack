import React, { useEffect, useMemo, useState } from "react";
import Card from "../components/Card.jsx";
import { useAuth } from "../state/auth.jsx";
import { io } from "socket.io-client";
import { API_BASE } from "../lib/api.js";

export default function SupportChat() {
  const { accessToken, user } = useAuth();
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("connecting");

  const socket = useMemo(() => {
    return io(API_BASE, {
      autoConnect: true,
      auth: { token: accessToken }
    });
  }, [accessToken]);

  useEffect(() => {
    socket.on("connect", () => setStatus("connected"));
    socket.on("disconnect", () => setStatus("disconnected"));
    socket.on("connect_error", () => setStatus("error"));

    socket.emit("chat:history", (history) => setMsgs(history || []));
    socket.on("chat:new", (m) => setMsgs(prev => [...prev, m]));

    return () => socket.disconnect();
  }, [socket]);

  function send() {
    const t = text.trim();
    if (!t) return;
    socket.emit("chat:send", t, () => {});
    setText("");
  }

  return (
    <div className="max-w-3xl">
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Support chat</h2>
          <div className="text-xs text-gray-600">Status: {status}</div>
        </div>

        <div className="mt-4 border rounded-lg p-3 h-[380px] overflow-auto bg-gray-50">
          {msgs.map(m => (
            <div key={m._id} className={"mb-2 " + (m.senderId === user.sub ? "text-right" : "text-left")}>
              <div className="text-xs text-gray-500">{m.senderName} • {new Date(m.createdAt).toLocaleTimeString()}</div>
              <div className={"inline-block px-3 py-2 rounded-lg text-sm " + (m.senderId === user.sub ? "bg-black text-white" : "bg-white border")}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <input className="border rounded-md px-3 py-2 flex-1" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type message..." onKeyDown={(e)=>{ if(e.key==="Enter") send(); }} />
          <button onClick={send} className="bg-black text-white rounded-md px-4 py-2">Send</button>
        </div>

        <div className="mt-2 text-xs text-gray-600">
          Support/admin can join your room from admin dashboard (for demo they can just login and open support chat too).
        </div>
      </Card>
    </div>
  );
}
