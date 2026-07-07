import mongoose from "mongoose";
import { afterAll, beforeAll, beforeEach } from "@jest/globals";

process.env.NODE_ENV = "test";
process.env.JWT_SECRET ||= "test_access_token_secret_not_for_production";
process.env.JWT_REFRESH_SECRET ||= "test_refresh_token_secret_not_for_production";
process.env.CORS_ORIGIN ||= "http://localhost:5173";

beforeAll(async () => {
  const mongoUri = process.env.MONGO_URI_TEST;

  if (!mongoUri) {
    throw new Error(
      "MONGO_URI_TEST is required for integration tests. Use a dedicated test database."
    );
  }

  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5_000 });
});

beforeEach(async () => {
  const collections = await mongoose.connection.db?.collections();
  await Promise.all((collections ?? []).map((collection) => collection.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
});
