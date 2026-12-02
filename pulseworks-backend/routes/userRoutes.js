const express = require("express");
const router = express.Router();

const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// All user management routes require authentication
router.use(protect);

// Only admins can view and manage users
router.use(authorize("admin"));

// GET all users and CREATE a user
router.route("/")
  .get(getUsers)
  .post(createUser);

// GET, UPDATE and DELETE a specific user
router.route("/:id")
  .get(getUser)
  .patch(updateUser)
  .delete(deleteUser);

module.exports = router;
