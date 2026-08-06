import mongoose from "mongoose";
import dotenv from "dotenv";
import AppIntegration from "../models/AppIntegration.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const count = await AppIntegration.countDocuments();
    if (count > 0) {
      console.log("ℹ️ Integrations already exist, skipping seed.");
      process.exit(0);
    }

    const samples = [
      {
        name: "Google Ads",
        description: "Sync ad performance and conversion events.",
        connected: true,
      },
      {
        name: "Meta Analytics",
        description: "Anonymous usage and engagement tracking.",
        connected: true,
      },
      {
        name: "Dropbox Backup",
        description: "Store exported privacy reports securely.",
        connected: false,
      },
      {
        name: "Stripe Billing",
        description: "Billing and payment events for your account.",
        connected: false,
      },
      {
        name: "Twitter Monitor",
        description: "Monitor mentions and potential identity risks.",
        connected: true,
      },
    ];

    await AppIntegration.insertMany(samples);
    console.log("🌱 Seeded sample integrations.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();
