import express from "express";

import { askGemini } from "../controller/aiContoller.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

// AI Task Auto-Summarizer
router.post(
    "/summarize",
    aiRateLimiter,
    askGemini
);

export default router;