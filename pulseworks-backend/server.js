
const dns = require("dns");

// Fix Node.js DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const mongoSanitize = require("express-mongo-sanitize");
require("dotenv").config();

const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
// Initialize Express
const app = express();

// 1. Security headers using Helmet
app.use(helmet());

// 2. Restricted CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 3. Parse incoming JSON requests
app.use(express.json({ limit: "10kb" }));

// 4. Sanitize request data against NoSQL injection
app.use(mongoSanitize());

// 5. Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PulseWorks API is running!",
  });
});
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
// 6. Global error handling middleware
app.use(errorMiddleware);

// 7. Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`PulseWorks server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start PulseWorks server:", error.message);
    process.exit(1);
  }
};

startServer();