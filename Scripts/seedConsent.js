import mongoose from "mongoose";
import Consent from "../models/Consent.js";

async function seed() {
  await mongoose.connect("mongodb://127.0.0.1:27017/PrivacyGuard");

  const userId = "YOUR_USER_ID_HERE"; // change from MongoDB users collection

  const services = [
    { service: "Analytics", permissions: ["granted"] },
    { service: "Ads Tracking", permissions: [] },
    { service: "Location", permissions: ["granted"] },
    { service: "Contacts Access", permissions: [] },
    { service: "Camera", permissions: ["granted"] },
  ];

  for (const s of services) {
    await Consent.create({ userId, service: s.service, permissions: s.permissions });
  }

  console.log("✔ Sample consents added.");
  process.exit();
}

seed().catch((e) => console.error(e));
