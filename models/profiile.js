import mongoose from "mongoose";

const policyVersionSchema = new mongoose.Schema({
  version: String,
  content: String,
  publishedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model("PolicyVersion", policyVersionSchema);
