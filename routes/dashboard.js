// Backend/routes/dashboard.js
import express from "express";
import DataAccessLog from "../models/DataAccessLog.js";
import RiskFinding from "../models/RiskFinding.js";

const router = express.Router();

// GET Dashboard Summary
router.get("/", async (req, res) => {
  try {
    // Latest Logs
    const logs = await DataAccessLog.find()
      .sort({ createdAt: -1 })
      .limit(10);

    // Recent Risk Findings
    const risks = await RiskFinding.find()
      .sort({ createdAt: -1 })
      .limit(5);

    // Dummy static values (replace later when models are ready)
    const activePolicies = 0;   // 🔴 Removed PolicyVersion
    const usersMonitored = 120;
    const reportsGenerated = logs.length;
    const stealthSessions = 8;

    const recentUpdates = [
      {
        id: 1,
        title: "🛡️ Enhanced Encryption",
        body: "We upgraded data protection standards across the system."
      },
      {
        id: 2,
        title: "⚠️ Risk Alert Feature",
        body: "AI-based threat detection added to dashboard."
      },
      {
        id: 3,
        title: "🔍 Audit Log Improvements",
        body: "Audit logs now include permission-level tracking."
      }
    ];

    res.json({
      activePolicies,
      usersMonitored,
      reportsGenerated,
      stealthSessions,
      recentUpdates,
      logs,
      risks,
    });
  } catch (err) {
    console.error("❌ Dashboard error:", err);
    res.status(500).json({ error: "Dashboard error", details: err.message });
  }
});

export default router;
