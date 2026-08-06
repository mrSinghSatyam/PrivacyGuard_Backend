// Backend/models/Consent.js
import mongoose from "mongoose";

const consentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    // e.g. "Analytics", "Location", "Ads Tracking"
    service: { type: String, required: true },

    // ["granted"] or [] etc.
    permissions: {
      type: [String],
      default: [],
    },

    // New: what this service actually does
    description: {
      type: String,
      default: "",
    },

    // New: privacy risk level
    riskLevel: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },

    grantedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Consent", consentSchema);
