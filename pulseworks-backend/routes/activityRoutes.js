
const express = require("express");
const router = express.Router();

const { getActivities } = require("../controllers/activityController");
const { protect } = require("../middleware/authMiddleware");

// All activity routes require authentication
router.use(protect);

// Get workspace activity feed
router.get("/", getActivities);

module.exports = router;