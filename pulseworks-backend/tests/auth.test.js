const request = require("supertest");
const app = require("../app");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

jest.mock("../models/User");

describe("Authentication API Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.JWT_SECRET = "test-secret-for-jest-only";
  });

  describe("POST /api/auth/register", () => {
    test("should register a new user successfully", async () => {
      User.findOne.mockResolvedValue(null);

      User.create.mockResolvedValue({
        _id: "123456789012",
        name: "Test User",
        email: "test@example.com",
        role: "member",
      });

      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Password123",
        });

      expect(response.statusCode).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Registration successful");
      expect(User.create).toHaveBeenCalled();
      expect(response.headers["set-cookie"]).toBeDefined();
      expect(response.body.data.user.password).toBeUndefined();
    });

    test("should reject registration with missing fields", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          email: "test@example.com",
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });

    test("should reject passwords shorter than 8 characters", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "123",
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe(
        "Password must contain at least 8 characters"
      );
    });

    test("should reject an already registered email", async () => {
      User.findOne.mockResolvedValue({
        email: "test@example.com",
      });

      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Password123",
        });

      expect(response.statusCode).toBe(409);
      expect(response.body.message).toBe(
        "Email is already registered"
      );
    });
  });

  describe("POST /api/auth/login", () => {
    test("should login successfully with valid credentials", async () => {
      const user = {
        _id: "123456789012",
        name: "Test User",
        email: "test@example.com",
        password: "hashed-password",
        role: "member",
      };

      const select = jest.fn().mockResolvedValue(user);
      User.findOne.mockReturnValue({ select });
      jest.spyOn(bcrypt, "compare").mockResolvedValue(true);

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "Password123",
        });

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Login successful");
      expect(response.headers["set-cookie"]).toBeDefined();

      bcrypt.compare.mockRestore();
    });

    test("should reject invalid credentials", async () => {
      const select = jest.fn().mockResolvedValue(null);
      User.findOne.mockReturnValue({ select });

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "wrong@example.com",
          password: "WrongPassword",
        });

      expect(response.statusCode).toBe(401);
      expect(response.body.message).toBe(
        "Invalid email or password"
      );
    });

    test("should reject missing login fields", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
        });

      expect(response.statusCode).toBe(400);
    });
  });

  describe("POST /api/auth/logout", () => {
    test("should logout successfully", async () => {
      const response = await request(app)
        .post("/api/auth/logout");

      expect(response.statusCode).toBe(200);
      expect(response.body.message).toBe(
        "Logged out successfully"
      );
      expect(response.headers["set-cookie"]).toBeDefined();
    });
  });

  describe("GET /api/auth/me", () => {
    test("should reject requests without authentication", async () => {
      const response = await request(app)
        .get("/api/auth/me");

      expect(response.statusCode).toBe(401);
      expect(response.body.message).toBe(
        "Not authenticated. Please log in."
      );
    });

    test("should reject invalid JWT tokens", async () => {
      const response = await request(app)
        .get("/api/auth/me")
        .set("Cookie", "token=invalid-token");

      expect(response.statusCode).toBe(401);
      expect(response.body.message).toBe(
        "Invalid or expired authentication token"
      );
    });

    test("should return authenticated user details", async () => {
      const token = jwt.sign(
        { id: "123456789012" },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      const user = {
        _id: "123456789012",
        name: "Test User",
        email: "test@example.com",
        role: "member",
      };

      User.findById.mockResolvedValue(user);

      const response = await request(app)
        .get("/api/auth/me")
        .set("Cookie", `token=${token}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe(
        "test@example.com"
      );
    });
  });
});