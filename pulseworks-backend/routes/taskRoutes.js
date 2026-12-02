
const express = require("express");
const router = express.Router();

const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const upload = require("../middleware/upload");
const { protect } = require("../middleware/authMiddleware");

// All task routes require login
router.use(protect);

// GET all tasks and POST a new task
router.route("/")
  .get(getTasks)
  .post(upload.single("attachment"), createTask);

// GET, UPDATE and DELETE a specific task
router.route("/:id")
  .get(getTask)
  .patch(upload.single("attachment"), updateTask)
  .delete(deleteTask);

module.exports = router;
