import express, { Request, Response } from "express";
import cors from "cors";
import { incomingLogger } from "../middleware/IncomingLogger/IncomingLogger";
import { errorHandler } from "../middleware/ErrorHandler/ErrorHandler";

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Request Logger
app.use(incomingLogger);

// Health Check Route
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

// TODO: Mount application routes here

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

export default app;
