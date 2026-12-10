
const request = require("supertest");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = "test-secret-for-jest-only";

// Mock database models and Cloudinary
jest.mock("../models/User");
jest.mock("../models/Task");
jest.mock("../models/Activity");

jest.mock("../config/cloudinary", () => ({
  uploader: {
    upload: jest.fn(),
  },
}));

const app = require("../app");
const User = require("../models/User");
const Task = require("../models/Task");
const Activity = require("../models/Activity");

const userId = "123456789012";
const taskId = "654321098765";

// Mock user
const testUser = {
  _id: userId,
  name: "Test User",
  email: "test@example.com",
  role: "member",
};

// Mock task
const testTask = {
  _id: taskId,
  title: "Test Task",
  description: "Testing CRUD operations",
  priority: "High",
  status: "Pending",
  user: userId,
  attachments: [],
  save: jest.fn().mockResolvedValue(true),
};

// Generate authentication token
const createToken = () =>
  jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

// Generate authentication cookie
const authCookie = () => `token=${createToken()}`;

// Mock activity creation and population
const mockActivity = () => {
  Activity.create.mockResolvedValue({
    _id: "activity123",
  });

  Activity.findById.mockReturnValue({
    populate: jest.fn().mockResolvedValue({
      _id: "activity123",
      action: "created",
    }),
  });
};

describe("Task CRUD API Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    User.findById.mockResolvedValue(testUser);

    mockActivity();

    testTask.save = jest.fn().mockResolvedValue(true);
    testTask.attachments = [];
  });

  // AUTHENTICATION PROTECTION
  describe("Authentication protection", () => {
    test("should reject requests without a login token", async () => {
      const response = await request(app)
        .get("/api/tasks");

      expect(response.statusCode).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  // GET ALL TASKS
  describe("GET /api/tasks", () => {
    test("should return all tasks for the logged-in user", async () => {
      const tasks = [testTask];

      Task.find.mockReturnValue({
        sort: jest.fn().mockResolvedValue(tasks),
      });

      const response = await request(app)
        .get("/api/tasks")
        .set("Cookie", authCookie());

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(1);
      expect(response.body.data).toHaveLength(1);

      expect(Task.find).toHaveBeenCalledWith({
        user: userId,
      });
    });
  });

  // GET SINGLE TASK
  describe("GET /api/tasks/:id", () => {
    test("should return a single task", async () => {
      Task.findOne.mockResolvedValue(testTask);

      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Cookie", authCookie());

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe("Test Task");
    });

    test("should return 404 when task does not exist", async () => {
      Task.findOne.mockResolvedValue(null);

      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Cookie", authCookie());

      expect(response.statusCode).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  // CREATE TASK
  describe("POST /api/tasks", () => {
    test("should create a task successfully", async () => {
      Task.create.mockResolvedValue(testTask);

      const response = await request(app)
        .post("/api/tasks")
        .set("Cookie", authCookie())
        .send({
          title: "Test Task",
          description: "Testing CRUD operations",
          priority: "High",
          status: "Pending",
        });

      expect(response.statusCode).toBe(201);
      expect(response.body.success).toBe(true);

      expect(response.body.message).toBe(
        "Task created successfully"
      );

      expect(Task.create).toHaveBeenCalled();
      expect(Activity.create).toHaveBeenCalled();
    });
  });

  // UPDATE TASK
  describe("PATCH /api/tasks/:id", () => {
    test("should update an existing task", async () => {
      const taskToUpdate = {
        ...testTask,
        attachments: [],
        save: jest.fn().mockResolvedValue(true),
      };

      Task.findOne.mockResolvedValue(taskToUpdate);

      const response = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set("Cookie", authCookie())
        .send({
          title: "Updated Task",
          status: "Completed",
        });

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);

      expect(response.body.message).toBe(
        "Task updated successfully"
      );

      expect(taskToUpdate.title).toBe("Updated Task");
      expect(taskToUpdate.status).toBe("Completed");
      expect(taskToUpdate.save).toHaveBeenCalled();
      expect(Activity.create).toHaveBeenCalled();
    });

    test("should return 404 when updating a missing task", async () => {
      Task.findOne.mockResolvedValue(null);

      const response = await request(app)
        .patch(`/api/tasks/${taskId}`)
        .set("Cookie", authCookie())
        .send({
          title: "Updated Task",
        });

      expect(response.statusCode).toBe(404);
    });
  });

  // DELETE TASK
  describe("DELETE /api/tasks/:id", () => {
    test("should delete an existing task", async () => {
      Task.findOneAndDelete.mockResolvedValue(testTask);

      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set("Cookie", authCookie());

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);

      expect(response.body.message).toBe(
        "Task deleted successfully"
      );

      expect(Task.findOneAndDelete).toHaveBeenCalled();
      expect(Activity.create).toHaveBeenCalled();
    });

    test("should return 404 when deleting a missing task", async () => {
      Task.findOneAndDelete.mockResolvedValue(null);

      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set("Cookie", authCookie());

      expect(response.statusCode).toBe(404);
    });
  });
});