import { Router } from "express";
import { AuthController } from "../../controllers/AuthController";
import container from "../ioc/registry";

export const getAuthRoutes = () => {
  const router = Router();
  
  // Retrieve the controller instance from the Awilix DI container
  const authController = container.resolve<AuthController>("authController");
  
  router.post("/register", authController.register);
  router.post("/login", authController.login);
  router.post("/refresh", authController.refresh);
  router.post("/logout", authController.logout);
  
  return router;
};
