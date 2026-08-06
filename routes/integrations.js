// Backend/routes/integrations.js
import express from "express";
import AppIntegration from "../models/AppIntegration.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const integration = new AppIntegration(req.body);
    await integration.save();
    res.json(integration);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const integrations = await AppIntegration.find();
    res.json(integrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { connected } = req.body;

    const updated = await AppIntegration.findByIdAndUpdate(
      id,
      { connected },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Integration not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
