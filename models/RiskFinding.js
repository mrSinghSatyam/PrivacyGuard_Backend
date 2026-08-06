import mongoose from "mongoose";

const riskFindingSchema = new mongoose.Schema({
  type: String,
  severity: { type: String, enum: ["low", "medium", "high"], default: "low" },
  description: String,
  detectedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model("RiskFinding", riskFindingSchema);
