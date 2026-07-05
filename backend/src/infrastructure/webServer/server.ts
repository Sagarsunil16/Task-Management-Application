import express, { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { incomingLogger } from "../middleware/IncomingLogger/IncomingLogger";
import { errorHandler } from "../middleware/ErrorHandler/ErrorHandler";
import { getAuthRoutes } from "../routes/authAccessRoutes";
import { getTaskRoutes } from "../routes/taskAccessRoutes";
import container, { setupRegistry } from "../ioc/registry";

// Initialize DI container
setupRegistry();

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// HTTP Request Logger
app.use(incomingLogger);

// Health Check Route
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

// API Routes
app.use("/api/auth", getAuthRoutes());
app.use("/api/tasks", getTaskRoutes(container));

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

export default app;
