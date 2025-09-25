import express from "express";
import { analyzeImage, uploadMiddleware } from "../controllers/imageAnalysis";

const router = express.Router();

// Image analysis route
router.post("/analyze", uploadMiddleware, analyzeImage);

// Test endpoint
router.get("/test", (req, res) => {
  res.json({ message: "Image analysis endpoint is working" });
});

export default router;