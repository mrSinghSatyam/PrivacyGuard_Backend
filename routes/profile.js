// Backend/routes/profile.js
import express from "express";
import User from "../models/User.js";
import { getIo } from "../utils/socket.js"; // already used in audit, etc.

const router = express.Router();

// helper – for now we just use a single demo user
async function getOrCreateDemoUser() {
  let user = await User.findOne({ email: "demo@privacyguard.test" });
  if (!user) {
    user = await User.create({
      name: "Satyam (Demo)",
      email: "demo@privacyguard.test",
      role: "Owner",
    });
  }
  return user;
}

// GET /api/profile  -> profile data for UI
router.get("/", async (req, res) => {
  try {
    const user = await getOrCreateDemoUser();
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      joined: user.createdAt,
      stealthEnabled: user.stealthEnabled,
    });
  } catch (err) {
    console.error("Profile GET error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/profile/stealth  -> used by Dashboard button
router.post("/stealth", async (req, res) => {
  try {
    const { enabled } = req.body;
    const user = await getOrCreateDemoUser();

    user.stealthEnabled = !!enabled;
    await user.save();

    const io = getIo();
    io.emit("newAudit", {
      actor: user.name,
      action: enabled ? "Enabled Stealth Mode" : "Disabled Stealth Mode",
      createdAt: new Date(),
    });

    res.json({ success: true, stealthEnabled: user.stealthEnabled });
  } catch (err) {
    console.error("Stealth toggle error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
