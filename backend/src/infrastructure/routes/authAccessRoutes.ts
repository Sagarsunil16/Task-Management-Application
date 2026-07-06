import express from "express";
import container from "../ioc/registry";
import { AuthController } from "../../controllers/AuthController";
import { authRateLimit } from "../middleware/RateLimit/AuthRateLimit";

const router = express.Router();

router.post("/register", authRateLimit, async (req, res, next) => container.resolve<AuthController>("authController").register(req, res, next));
router.post("/login", authRateLimit, async (req, res, next) => container.resolve<AuthController>("authController").login(req, res, next));
router.post("/refresh", async (req, res, next) => container.resolve<AuthController>("authController").refresh(req, res, next));
router.post("/logout", async (req, res, next) => container.resolve<AuthController>("authController").logout(req, res, next));

export default router;
