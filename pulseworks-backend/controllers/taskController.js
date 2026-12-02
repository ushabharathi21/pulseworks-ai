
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

// GET all tasks
const getTasks = async (req, res, next) => {
  try {
    // Admins can view all tasks; members can view only their own
    const filter =
      req.user.role === "admin"
        ? {}
        : { user: req.user._id };

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// GET one task
const getTask = async (req, res, next) => {
  try {
    const filter =
      req.user.role === "admin"
        ? { _id: req.params.id }
        : { _id: req.params.id, user: req.user._id };

    const task = await Task.findOne(filter);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied",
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

// CREATE task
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
      user: req.user._id,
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

// UPDATE task
const updateTask = async (req, res, next) => {
  try {
    const filter =
      req.user.role === "admin"
        ? { _id: req.params.id }
        : { _id: req.params.id, user: req.user._id };

    const task = await Task.findOne(filter);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied",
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

// DELETE task
const deleteTask = async (req, res, next) => {
  try {
    const filter =
      req.user.role === "admin"
        ? { _id: req.params.id }
        : { _id: req.params.id, user: req.user._id };

    const task = await Task.findOneAndDelete(filter);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied",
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