import express from "express";
import container from "../ioc/registry";
import { AuthController } from "../../controllers/AuthController";

const router = express.Router();
const controller = container.resolve<AuthController>("authController");

router.post("/register", async (req, res, next) => controller.register(req, res, next));
router.post("/login", async (req, res, next) => controller.login(req, res, next));
router.post("/refresh", async (req, res, next) => controller.refresh(req, res, next));
router.post("/logout", async (req, res, next) => controller.logout(req, res, next));

export default router;
