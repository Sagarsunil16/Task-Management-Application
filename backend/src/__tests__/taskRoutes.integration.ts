import request from "supertest";
import app from "../infrastructure/webServer/server";
import mongoose from "mongoose";
import { describe, it, expect, beforeEach } from "@jest/globals";

describe("Task Routes (Integration)", () => {
  let accessToken: string;

  beforeEach(async () => {
    const collections = await mongoose.connection.db?.collections();
    if (collections) {
      for (let collection of collections) {
        await collection.deleteMany({});
      }
    }

    // Register a user and get the token
    const res = await request(app).post("/api/auth/register").send({
      name: "Task User",
      email: "taskuser@test.com",
      password: "password123",
    });

    accessToken = res.body.data.accessToken;
  });

  describe("POST /api/tasks", () => {
    it("should create a new task when authenticated", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({
          title: "Integration Task",
          description: "Integration Desc",
          status: "To Do",
          priority: "High",
        });

      expect(res.status).toBe(201);
      expect(res.body.status).toBe(true);
      expect(res.body.data.title).toBe("Integration Task");
    });

    it("should fail to create task without token", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .send({
          title: "Integration Task",
        });

      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/tasks", () => {
    it("should fetch tasks for the user", async () => {
      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Task 1" });

      const res = await request(app)
        .get("/api/tasks")
        .set("Authorization", `Bearer ${accessToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.tasks.length).toBe(1);
      expect(res.body.data.tasks[0].title).toBe("Task 1");
    });
  });
});
