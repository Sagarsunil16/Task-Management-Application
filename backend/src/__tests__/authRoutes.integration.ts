import request from "supertest";
import app from "../infrastructure/webServer/server";
import mongoose from "mongoose";
import { describe, it, expect, beforeEach } from "@jest/globals";

describe("Auth Routes (Integration)", () => {
  beforeEach(async () => {
    const collections = await mongoose.connection.db?.collections();
    if (collections) {
      for (let collection of collections) {
        await collection.deleteMany({});
      }
    }
  });

  describe("POST /api/auth/register", () => {
    it("should register a new user", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "integration@test.com",
        password: "password123",
      });

      expect(res.status).toBe(201);
      expect(res.body.status).toBe(true);
      expect(res.body.data).toHaveProperty("accessToken");
      expect(res.body.data.user.email).toBe("integration@test.com");
    });

    it("should fail on duplicate email", async () => {
      await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "duplicate@test.com",
        password: "password123",
      });

      const res = await request(app).post("/api/auth/register").send({
        name: "Test User 2",
        email: "duplicate@test.com",
        password: "password123",
      });

      expect(res.status).toBe(409);
      expect(res.body.status).toBe(false);
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login successfully", async () => {
      await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "login@test.com",
        password: "password123",
      });

      const res = await request(app).post("/api/auth/login").send({
        email: "login@test.com",
        password: "password123",
      });

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveProperty("accessToken");
      const cookie = res.headers["set-cookie"];
      expect(cookie).toBeDefined();
    });
  });
});
