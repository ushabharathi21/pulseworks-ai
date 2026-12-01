const express = require("express");
const router = express.Router();

const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// GET all tasks and POST a new task
router.route("/")
  .get(getTasks)
  .post(createTask);

// GET, UPDATE and DELETE a specific task
router.route("/:id")
  .get(getTask)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;