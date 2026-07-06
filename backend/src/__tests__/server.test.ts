import request from "supertest";
import { describe, expect, it } from "@jest/globals";
import app from "../infrastructure/webServer/server";

describe("API server", () => {
  it("returns health status with defensive security headers", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["x-frame-options"]).toBe("DENY");
  });
});
