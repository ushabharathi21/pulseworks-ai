const express = require("express");
const router = express.Router();

const {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");

// All notification routes require authentication
router.use(protect);

// GET /api/notifications
router.get("/", getNotifications);

// PATCH /api/notifications/read-all
router.patch("/read-all", markAllNotificationsRead);

// PATCH /api/notifications/:id/read
router.patch("/:id/read", markNotificationRead);

module.exports = router;