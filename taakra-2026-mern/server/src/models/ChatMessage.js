import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema({
  roomId: { type: String, required: true, index: true },
  senderRole: { type: String, enum: ["user", "admin", "support"], required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  senderName: { type: String, required: true },
  text: { type: String, required: true }
}, { timestamps: true });

export const ChatMessage = mongoose.model("ChatMessage", chatMessageSchema);
