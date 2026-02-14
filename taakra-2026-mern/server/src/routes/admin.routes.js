import { Router } from "express";
import bcrypt from "bcryptjs";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { Competition } from "../models/Competition.js";
import { Registration } from "../models/Registration.js";

const router = Router();

// One-time bootstrap admin (if no admin exists)
router.post("/bootstrap", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ message: "name, email, password required" });

  const adminCount = await User.countDocuments({ role: "admin" });
  if (adminCount > 0) return res.status(409).json({ message: "Admin already exists" });

  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: "admin"
  });

  res.status(201).json({ id: admin._id, email: admin.email });
});

// admin-only: create support member
router.post("/support", requireAuth, requireRole("admin"), async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ message: "name, email, password required" });

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ message: "Email already exists" });

  const passwordHash = await bcrypt.hash(password, 12);
  const support = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: "support"
  });

  res.status(201).json({ id: support._id, email: support.email, role: support.role });
});

router.get("/support", requireAuth, requireRole("admin"), async (_req, res) => {
  const users = await User.find({ role: "support" }).select("_id name email role createdAt");
  res.json(users);
});

router.delete("/support/:id", requireAuth, requireRole("admin"), async (req, res) => {
  await User.findOneAndDelete({ _id: req.params.id, role: "support" });
  res.json({ ok: true });
});

// dashboard analytics
router.get("/stats", requireAuth, requireRole("admin", "support"), async (_req, res) => {
  const totalUsers = await User.countDocuments({ role: "user" });
  const totalCompetitions = await Competition.countDocuments();
  const totalRegistrations = await Registration.countDocuments();

  const topCompetitions = await Competition.find()
    .sort({ registrationCount: -1 })
    .limit(10)
    .select("title registrationCount slug");

  res.json({ totalUsers, totalCompetitions, totalRegistrations, topCompetitions });
});

export default router;
