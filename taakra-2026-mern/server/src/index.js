import dotenv from "dotenv";
dotenv.config();

import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import passport from "passport";
import { Server as SocketIOServer } from "socket.io";

import { connectDB } from "./lib/db.js";
import { initPassport } from "./lib/passport.js";
import { errorHandler, notFound } from "./middleware/errors.js";

import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import competitionRoutes from "./routes/competition.routes.js";
import registrationRoutes from "./routes/registration.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import chatbotRoutes from "./routes/chatbot.routes.js";
import { registerSocketHandlers } from "./socket/chat.socket.js";

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: { origin: process.env.CLIENT_URL, credentials: true }
});

registerSocketHandlers(io);

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300
}));

app.get("/health", (_, res) => res.json({ ok: true }));

app.use(passport.initialize());
initPassport(passport);

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/competitions", competitionRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/chatbot", chatbotRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

await connectDB(process.env.MONGO_URI);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
