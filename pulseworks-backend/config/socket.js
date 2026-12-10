const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const initializeSocket = (httpServer) => {
  const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:5173",
  ].filter(Boolean);

  const io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      credentials: true,
      methods: ["GET", "POST"],
    },
  });

  // Authenticate socket connections using JWT cookie
  io.use(async (socket, next) => {
    try {
      const cookieHeader = socket.handshake.headers.cookie;

      if (!cookieHeader) {
        return next(new Error("Authentication required"));
      }

      const cookies = Object.fromEntries(
        cookieHeader.split(";").map((cookie) => {
          const [key, ...value] = cookie.trim().split("=");
          return [key, decodeURIComponent(value.join("="))];
        })
      );

      const token = cookies.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);

      if (!user) {
        return next(new Error("User not found"));
      }

      socket.user = user;
      next();
    } catch (error) {
      next(new Error("Invalid or expired authentication token"));
    }
  });

  // Handle authenticated connections
  io.on("connection", (socket) => {
    const userRoom = `user:${socket.user._id}`;

    socket.join(userRoom);

    console.log(`User connected: ${socket.user._id}`);
    console.log(`Joined room: ${userRoom}`);

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.user._id}`);
    });
  });

  return io;
};

module.exports = initializeSocket;