import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";

import dashboardRoutes from "./routes/dashboard.js";
import consentRoutes from "./routes/consent.js";
import integrationRoutes from "./routes/integrations.js";
import profileRoutes from "./routes/profile.js";
import auditRoutes from "./routes/audit.js";
import { initSocket } from "./utils/socket.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Socket.IO
const io = initSocket(server);

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB error:", err.message);
    process.exit(1);
  });

// Routes
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/consent", consentRoutes);
app.use("/api/integrations", integrationRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/audit", auditRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Api is live!");
});

// Socket events
io.on("connection", (socket) => {
  console.log("⚡ Client connected:", socket.id);
  io.emit("appStatus", "App is live!");
  socket.on("disconnect", () =>
    console.log("Client disconnected:", socket.id)
  );
});

// Start server
server.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
