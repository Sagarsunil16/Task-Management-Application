import express, { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { incomingLogger } from "../middleware/IncomingLogger/IncomingLogger";
import { errorHandler } from "../middleware/ErrorHandler/ErrorHandler";
import authRoutes from "../routes/authAccessRoutes";
import taskRoutes from "../routes/taskAccessRoutes";
import container, { setupRegistry } from "../ioc/registry";
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from '../config/swagger';
import { securityHeaders } from "../middleware/Security/SecurityHeaders";

// Initialize DI container
setupRegistry();

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(securityHeaders);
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
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Swagger Documentation Route
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

export default app;
