import express from "express";
import container from "../ioc/registry";
import { AuthController } from "../../controllers/AuthController";

const router = express.Router();

router.post("/register", async (req, res, next) => container.resolve<AuthController>("authController").register(req, res, next));
router.post("/login", async (req, res, next) => container.resolve<AuthController>("authController").login(req, res, next));
router.post("/refresh", async (req, res, next) => container.resolve<AuthController>("authController").refresh(req, res, next));
router.post("/logout", async (req, res, next) => container.resolve<AuthController>("authController").logout(req, res, next));

export default router;
