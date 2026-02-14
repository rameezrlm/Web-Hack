import mongoose from "mongoose";

const competitionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: "" },
  rules: { type: String, default: "" },
  prizes: { type: String, default: "" },
  startDate: { type: Date, required: true },
  deadline: { type: Date, required: true },
  isTrending: { type: Boolean, default: false },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  registrationCount: { type: Number, default: 0 }
}, { timestamps: true });

competitionSchema.index({ title: "text", description: "text", rules: "text" });

export const Competition = mongoose.model("Competition", competitionSchema);
