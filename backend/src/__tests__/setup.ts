import mongoose from "mongoose";
import dotenv from "dotenv";
import { beforeAll, afterAll } from "@jest/globals";

dotenv.config();

beforeAll(async () => {
  // Connect to a test database if not already connected
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/task_management_test");
  }
});

afterAll(async () => {
  await mongoose.disconnect();
});
