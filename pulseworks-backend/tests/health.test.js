const request = require("supertest");
const app = require("../app");

describe("PulseWorks API Health Check", () => {
  test("should return 200 when API is running", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "PulseWorks API is running!",
    });
  });
});