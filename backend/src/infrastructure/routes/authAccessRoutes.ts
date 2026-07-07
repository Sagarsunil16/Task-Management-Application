import express from "express";
import container from "../ioc/registry";
import { AuthController } from "../../controllers/AuthController";
import { authRateLimit } from "../middleware/RateLimit/AuthRateLimit";
import { IAuthMiddleware } from "../middleware/Auth/IAuthMiddleware";

const router = express.Router();

const requireAuth = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const middleware = await container.resolve<IAuthMiddleware>("authMiddleware").verify();
    middleware(req, res, next);
  } catch (error) {
    next(error);
  }
};

router.post("/register", authRateLimit, async (req, res, next) => container.resolve<AuthController>("authController").register(req, res, next));
router.post("/login", authRateLimit, async (req, res, next) => container.resolve<AuthController>("authController").login(req, res, next));
router.post("/refresh", async (req, res, next) => container.resolve<AuthController>("authController").refresh(req, res, next));
router.post("/logout", async (req, res, next) => container.resolve<AuthController>("authController").logout(req, res, next));
router.post("/change-password", requireAuth, async (req, res, next) => container.resolve<AuthController>("authController").changePassword(req, res, next));
router.put("/profile", requireAuth, async (req, res, next) => container.resolve<AuthController>("authController").updateProfile(req, res, next));
router.delete("/profile", requireAuth, async (req, res, next) => container.resolve<AuthController>("authController").deleteAccount(req, res, next));

export default router;
