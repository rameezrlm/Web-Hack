import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Registration } from "../models/Registration.js";
import { Competition } from "../models/Competition.js";

const router = Router();

// register for a competition (user)
router.post("/:competitionId", requireAuth, async (req, res) => {
  const competitionId = req.params.competitionId;
  const comp = await Competition.findById(competitionId);
  if (!comp) return res.status(404).json({ message: "Competition not found" });

  try {
    const reg = await Registration.create({
      user: req.user.sub,
      competition: competitionId
    });
    await Competition.findByIdAndUpdate(competitionId, { $inc: { registrationCount: 1 } });
    res.status(201).json(reg);
  } catch (e) {
    if (String(e?.code) === "11000") {
      return res.status(409).json({ message: "Already registered" });
    }
    throw e;
  }
});

// user's registered comps
router.get("/me/list", requireAuth, async (req, res) => {
  const regs = await Registration.find({ user: req.user.sub })
    .populate({ path: "competition", populate: { path: "category" } })
    .sort({ createdAt: -1 });

  res.json(regs);
});

// admin: view all by count, pending approvals etc
router.get("/admin/pending", requireAuth, requireRole("admin", "support"), async (_req, res) => {
  const regs = await Registration.find({ status: "pending" })
    .populate("user")
    .populate("competition")
    .sort({ createdAt: -1 });
  res.json(regs);
});

router.put("/admin/:id/status", requireAuth, requireRole("admin", "support"), async (req, res) => {
  const { status, notes } = req.body || {};
  if (!["pending", "approved", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }
  const reg = await Registration.findByIdAndUpdate(req.params.id, { status, notes: notes || "" }, { new: true });
  res.json(reg);
});

export default router;
