import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { User } from "../models/User.js";

export function initPassport(passport) {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL } = process.env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_CALLBACK_URL) {
    console.warn("Google OAuth env vars missing. Google login will not work until configured.");
    return;
  }

  passport.use(new GoogleStrategy({
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: GOOGLE_CALLBACK_URL
  }, async (_accessToken, _refreshToken, profile, done) => {
    try {
      const email = profile?.emails?.[0]?.value?.toLowerCase();
      if (!email) return done(new Error("Google account has no email"), null);

      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({
          name: profile.displayName || "Google User",
          email,
          passwordHash: "OAUTH",
          role: "user",
          oauthProvider: "google",
          oauthId: profile.id
        });
      } else {
        user.oauthProvider = "google";
        user.oauthId = profile.id;
        await user.save();
      }
      done(null, user);
    } catch (e) {
      done(e, null);
    }
  }));
}
