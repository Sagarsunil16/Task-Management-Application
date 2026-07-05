import express from "express";
import container from "../ioc/registry";
import { TaskController } from "../../controllers/TaskController";

const router = express.Router();
const controller = container.resolve<TaskController>("taskController");

router.get("/", async (req, res, next) => controller.getAllTasks(req, res, next));
router.post("/", async (req, res, next) => controller.createTask(req, res, next));
router.put("/:id", async (req, res, next) => controller.updateTask(req, res, next));
router.delete("/:id", async (req, res, next) => controller.deleteTask(req, res, next));
router.get("/dashboard", async (req, res, next) => controller.getDashboardStats(req, res, next));

export default router;
