
const express = require("express");
const { rateLimit } = require("express-rate-limit");

const { protect } = require("../middleware/authMiddleware");
const { summarizeTask } = require("../controllers/aiController");

const router = express.Router();

// Rate limiter for AI requests
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many AI requests. Please try again after 15 minutes.",
  },
});

// Protected AI summarization endpoint
router.post("/summarize/:taskId", protect, aiLimiter, summarizeTask);

module.exports = router;