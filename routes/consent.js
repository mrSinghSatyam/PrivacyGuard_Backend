import express from "express";
import mongoose from "mongoose";
import Consent from "../models/Consent.js";
import { getIo } from "../utils/socket.js";

const router = express.Router();

// default consent types that every user starts with
const DEFAULT_SERVICES = [
  "Analytics",
  "Personalized Ads",
  "Email Notifications",
  "Location Access",
  "Third-Party Sharing",
];

// upsert (create or update) a consent
router.post("/", async (req, res) => {
  try {
    const { userId, service, permissions = [] } = req.body;

    if (!userId || !service) {
      return res.status(400).json({ error: "userId and service are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    const consent = await Consent.findOneAndUpdate(
      { userId, service },
      { $set: { permissions, grantedAt: new Date() } },
      { new: true, upsert: true }
    );

    const io = getIo();
    io.emit("consentUpdated", {
      userId: consent.userId,
      service: consent.service,
      permissions: consent.permissions,
      grantedAt: consent.grantedAt,
    });

    res.status(201).json(consent);
  } catch (err) {
    console.error("Consent POST error:", err);
    res.status(500).json({ error: err.message });
  }
});

// get consents for a user (and seed defaults if none)
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }

    let consents = await Consent.find({ userId });

    // if this user has no consents, create default ones
    if (consents.length === 0) {
      const docs = DEFAULT_SERVICES.map((service) => ({
        userId,
        service,
        permissions: [],
      }));
      consents = await Consent.insertMany(docs);
    }

    res.status(200).json(consents);
  } catch (err) {
    console.error("Consent GET error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
