import { Router } from "express";
import { AwilixContainer } from "awilix";

export const getTaskRoutes = (container: AwilixContainer): Router => {
  const router = Router();
  
  // Resolve dependencies lazily or at initialization
  const taskController: any = container.resolve("taskController");
  const authMiddleware: any = container.resolve("authMiddleware");

  // Protect all task routes
  router.use(authMiddleware.verifyToken.bind(authMiddleware));

  router.post("/", taskController.createTask);
  router.get("/", taskController.getAllTasks);
  router.get("/dashboard", taskController.getDashboardStats);
  router.put("/:id", taskController.updateTask);
  router.delete("/:id", taskController.deleteTask);

  return router;
};
