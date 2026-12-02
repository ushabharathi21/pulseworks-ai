
const multer = require("multer");

const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
  }

  // Invalid MongoDB ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // Duplicate MongoDB field
  if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate field value";
  }

  // Multer file size and upload errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;

    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Image size must not exceed 5 MB";
    } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Unexpected file field. Use attachment.";
    } else {
      message = err.message;
    }
  }

  // Reject non-image files
  if (
    err.message === "Only image files are allowed!"
  ) {
    statusCode = 400;
    message = "Only image files are allowed!";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;
