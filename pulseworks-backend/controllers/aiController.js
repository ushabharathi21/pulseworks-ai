const mongoose = require("mongoose");
const Task = require("../models/Task");
const { summarizeTask: generateSummary } = require("../services/aiService");

// Generate an AI summary for an authenticated user's task
const summarizeTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    // Validate task ID
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    // Find task belonging to the logged-in user
    const task = await Task.findOne({
      _id: taskId,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or you do not have permission to access it",
      });
    }

    if (!task.description || !task.description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task description is required for AI summarization",
      });
    }

    // Prepare task details for AI
    const taskContent = `
      Title: ${task.title}
      Description: ${task.description}
      Priority: ${task.priority}
      Status: ${task.status}
    `;

    // Generate summary using OpenRouter service
    const summary = await generateSummary(taskContent);

    return res.status(200).json({
      success: true,
      message: "Task summarized successfully",
      data: {
        taskId: task._id,
        title: task.title,
        summary,
      },
    });
  } catch (error) {
    console.error("AI summarization error:", error.message);

    return res.status(502).json({
      success: false,
      message: "AI summarization service is currently unavailable",
    });
  }
};

module.exports = { summarizeTask };