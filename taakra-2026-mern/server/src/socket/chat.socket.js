import { ChatMessage } from "../models/ChatMessage.js";
import { verifyAccessToken } from "../lib/tokens.js";

/**
 * Rooms:
 * - user room id = `user:<userId>`
 * Support/admin joins rooms when chatting with that user.
 */
export function registerSocketHandlers(io) {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Missing token"));
    try {
      const payload = verifyAccessToken(token);
      socket.user = payload;
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.user.sub;
    const roomId = `user:${userId}`;
    socket.join(roomId);

    socket.on("chat:history", async (cb) => {
      const msgs = await ChatMessage.find({ roomId }).sort({ createdAt: 1 }).limit(200);
      cb?.(msgs);
    });

    socket.on("chat:send", async (text, cb) => {
      const clean = String(text || "").trim();
      if (!clean) return cb?.({ ok: false });

      const msg = await ChatMessage.create({
        roomId,
        senderRole: socket.user.role,
        senderId: socket.user.sub,
        senderName: socket.user.name || "User",
        text: clean.slice(0, 1500)
      });

      io.to(roomId).emit("chat:new", msg);
      cb?.({ ok: true });
    });

    // admin/support can join a user room explicitly to help that user
    socket.on("admin:joinRoom", async (targetUserId, cb) => {
      if (!["admin", "support"].includes(socket.user.role)) return cb?.({ ok: false });
      const rid = `user:${targetUserId}`;
      socket.join(rid);
      cb?.({ ok: true });
    });
  });
}
