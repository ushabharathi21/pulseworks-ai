const Task = require("../models/Task");
const cloudinary = require("../config/cloudinary");

// Helper: Upload image to Cloudinary
const uploadToCloudinary = async (file) => {
  const base64Image = file.buffer.toString("base64");

  const dataURI = `data:${file.mimetype};base64,${base64Image}`;

  const result = await cloudinary.uploader.upload(dataURI, {
    folder: "pulseworks/tasks",
    resource_type: "image",
  });

  return {
    url: result.secure_url,
    public_id: result.public_id,
  };
};

// @desc    Get all tasks
// @route   GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single task
// @route   GET /api/tasks/:id
const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a task with optional attachment
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, status } = req.body;

    const attachments = [];

    if (req.file) {
      const uploadedImage = await uploadToCloudinary(req.file);
      attachments.push(uploadedImage);
    }

    const task = await Task.create({
      title,
      description,
      priority,
      status,
      attachments,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task with optional attachment
// @route   PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "priority",
      "status",
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    }

    if (req.file) {
      const uploadedImage = await uploadToCloudinary(req.file);

      task.attachments.push(uploadedImage);
    }

    await task.save();

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};