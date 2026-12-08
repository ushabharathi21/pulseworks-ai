
const dns = require("dns");

// Fix Node.js DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const http = require("http");
const helmet = require("helmet");
const cors = require("cors");
const mongoSanitize = require("express-mongo-sanitize");
const cookieParser = require("cookie-parser");

require("dotenv").config();

const connectDB = require("./config/db");
const initializeSocket = require("./config/socket");
const errorMiddleware = require("./middleware/errorMiddleware");

const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");
const activityRoutes = require("./routes/activityRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

// Initialize Express
const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
const io = initializeSocket(server);
app.set("io", io);

// 1. Security headers
app.use(helmet());

// 2. CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 3. Parse incoming JSON
app.use(express.json({ limit: "10kb" }));

// 4. Parse cookies BEFORE authenticated routes
app.use(cookieParser());

// 5. Sanitize request data
app.use(mongoSanitize());

// 6. Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PulseWorks API is running!",
  });
});

// 7. API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/notifications", notificationRoutes);

// Activity route AFTER CORS and cookieParser
app.use("/api/activities", activityRoutes);

// 8. Global error handling
app.use(errorMiddleware);

// 9. Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    server.listen(PORT, () => {
      console.log(`PulseWorks server running on port ${PORT}`);
      console.log("Socket.io server initialized successfully");
    });
  } catch (error) {
    console.error("Failed to start PulseWorks server:", error.message);
    process.exit(1);
  }
};

startServer();
