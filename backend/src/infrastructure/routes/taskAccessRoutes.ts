import express from "express";
import container from "../ioc/registry";
import { TaskController } from "../../controllers/TaskController";

const router = express.Router();

router.get("/", async (req, res, next) => container.resolve<TaskController>("taskController").getAllTasks(req, res, next));
router.post("/", async (req, res, next) => container.resolve<TaskController>("taskController").createTask(req, res, next));
router.put("/:id", async (req, res, next) => container.resolve<TaskController>("taskController").updateTask(req, res, next));
router.delete("/:id", async (req, res, next) => container.resolve<TaskController>("taskController").deleteTask(req, res, next));
router.get("/dashboard", async (req, res, next) => container.resolve<TaskController>("taskController").getDashboardStats(req, res, next));

export default router;
