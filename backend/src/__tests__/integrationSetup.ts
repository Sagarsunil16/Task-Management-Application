import mongoose from "mongoose";
import { afterAll, beforeAll, beforeEach } from "@jest/globals";

process.env.NODE_ENV = "test";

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
