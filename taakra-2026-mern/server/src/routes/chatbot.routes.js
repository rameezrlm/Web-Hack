import { Router } from "express";
import runGemini from "../lib/gemini.js";

const router = Router();

router.post("/ask", async (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ message: "message is required" });

  try {
    const prompt =
      "You are Taakra assistant. Help users with competitions, rules, deadlines, registration, and navigation. Keep answers concise and practical.\n\nUser: " +
      message;

    const reply = await runGemini(prompt);
    res.json({ reply });
  } catch (e) {
    res.status(500).json({ message: "Gemini error", details: e.message });
  }
});

export default router;