import cron from "node-cron";
import RiskFinding from "../models/RiskFinding.js";

// Example scheduled job: detect random risks every 5 minutes
cron.schedule("*/5 * * * *", async () => {
  const risk = new RiskFinding({
    type: "Suspicious Access",
    severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
    description: "Randomly detected for demo",
  });
  await risk.save();
  console.log("New risk finding created:", risk);
});
