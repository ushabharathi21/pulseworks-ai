const dns = require("dns");

// Fix Node.js DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const http = require("http");

const connectDB = require("./config/db");
const initializeSocket = require("./config/socket");
const app = require("./app");

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
const io = initializeSocket(server);
app.set("io", io);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    server.listen(PORT, () => {
      console.log(`PulseWorks server running on port ${PORT}`);
      console.log("Socket.io server initialized successfully");
    });
  } catch (error) {
    console.error(
      "Failed to start PulseWorks server:",
      error.message
    );
    process.exit(1);
  }
};

// Start only when this file is executed directly
if (require.main === module) {
  startServer();
}

module.exports = { app, server, startServer };