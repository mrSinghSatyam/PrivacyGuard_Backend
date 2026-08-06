import mongoose from "mongoose";

const deletionRuleSchema = new mongoose.Schema({
  entityType: String,
  rule: String,
  appliedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model("DeletionRule", deletionRuleSchema);
