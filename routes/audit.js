// Backend/routes/audit.js
import express from "express";
import DataAccessLog from "../models/DataAccessLog.js";
import { getIo } from "../utils/socket.js";

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const logs = await DataAccessLog.find()
      .sort({ createdAt: -1 })
      .limit(50); // show latest 50

    res.json({ logs });
  } catch (err) {
    console.error("GET /api/audit error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const { actor, action } = req.body;
    if (!actor || !action) {
      return res
        .status(400)
        .json({ message: "actor and action required" });
    }

    const log = new DataAccessLog({
      actor,         // ✅ now saving actor also
      action,
    });
    await log.save();

    const io = getIo();
    io.emit("newAudit", log); // real-time update

    res.status(201).json({ message: "✅ Audit log saved", log });
  } catch (err) {
    console.error("POST /api/audit error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
