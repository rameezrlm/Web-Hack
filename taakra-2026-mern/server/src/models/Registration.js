import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  competition: { type: mongoose.Schema.Types.ObjectId, ref: "Competition", required: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  notes: { type: String, default: "" }
}, { timestamps: true });

registrationSchema.index({ user: 1, competition: 1 }, { unique: true });

export const Registration = mongoose.model("Registration", registrationSchema);
