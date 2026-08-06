import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  action: String,
  timestamp: { type: Date, default: Date.now },
  details: Object,
}, { timestamps: true });

export default mongoose.model("DataAccessLog", logSchema);
