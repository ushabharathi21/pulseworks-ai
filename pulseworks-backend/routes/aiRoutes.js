const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { summarizeTask } = require("../controllers/aiController");

const router = express.Router();

// Rate limiter for AI requests
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10, // Maximum 10 requests
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many AI requests. Please try again after 15 minutes.",
  },
});

// AI summarization endpoint
router.post("/summarize", aiLimiter, summarizeTask);

module.exports = router;