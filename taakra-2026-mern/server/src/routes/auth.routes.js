import { Router } from "express";
import bcrypt from "bcryptjs";
import passport from "passport";

import { User } from "../models/User.js";
import { signupSchema, loginSchema } from "../validation/auth.validation.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken, refreshCookieOptions } from "../lib/tokens.js";

const router = Router();

router.post("/signup", async (req, res, next) => {
  try {
    const data = signupSchema.parse(req.body);
    const exists = await User.findOne({ email: data.email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "Email already in use" });

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await User.create({
      name: data.name,
      email: data.email.toLowerCase(),
      passwordHash,
      role: "user"
    });

    const payload = { sub: user._id.toString(), role: user.role, email: user.email, name: user.name };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    res.cookie("refreshToken", refreshToken, refreshCookieOptions());
    res.status(201).json({ accessToken, user: payload });
  } catch (e) {
    next(e);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email.toLowerCase() });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    if (user.passwordHash === "OAUTH") {
      return res.status(401).json({ message: "Use Google login for this account" });
    }

    const ok = await bcrypt.compare(data.password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const payload = { sub: user._id.toString(), role: user.role, email: user.email, name: user.name };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    res.cookie("refreshToken", refreshToken, refreshCookieOptions());
    res.json({ accessToken, user: payload });
  } catch (e) {
    next(e);
  }
});

router.post("/refresh", async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) return res.status(401).json({ message: "Missing refresh token" });

  try {
    const payload = verifyRefreshToken(token);
    const accessToken = signAccessToken(payload);
    res.json({ accessToken, user: payload });
  } catch {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
});

router.post("/logout", async (_req, res) => {
  res.clearCookie("refreshToken", refreshCookieOptions());
  res.json({ ok: true });
});

// Google OAuth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));

router.get("/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/auth/google/failure" }),
  async (req, res) => {
    const user = req.user;
    const payload = { sub: user._id.toString(), role: user.role, email: user.email, name: user.name };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);
    res.cookie("refreshToken", refreshToken, refreshCookieOptions());

    // Redirect back with token in query for simplicity in dev
    const redirect = new URL(process.env.CLIENT_URL + "/oauth/callback");
    redirect.searchParams.set("token", accessToken);
    res.redirect(redirect.toString());
  }
);

router.get("/google/failure", (_req, res) => res.status(401).json({ message: "Google login failed" }));

export default router;
