"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const imageAnalysis_1 = require("../controllers/imageAnalysis");
const router = express_1.default.Router();
// Image analysis route
router.post("/analyze", imageAnalysis_1.uploadMiddleware, imageAnalysis_1.analyzeImage);
// Test endpoint
router.get("/test", (req, res) => {
    res.json({ message: "Image analysis endpoint is working" });
});
exports.default = router;
