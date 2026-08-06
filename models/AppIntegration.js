import mongoose from "mongoose";

const appIntegrationSchema = new mongoose.Schema({
  name: String,
  description: String,
  connected: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("AppIntegration", appIntegrationSchema);

