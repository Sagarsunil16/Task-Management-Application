import { Request, Response, NextFunction } from "express";
import { ITaskUseCase } from "../useCases/taskUseCase/ITaskUseCase";

export class TaskController {
  constructor(private taskUseCase: ITaskUseCase) {}

  getAllTasks = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?._id as string;
      const { status, priority, sortBy, order, page, limit } = req.query;

      const result = await this.taskUseCase.getTasks({
        userId,
        status: status as any,
        priority: priority as any,
        sortBy: sortBy as string,
        order: order as any,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
      });

      res.status(200).json({
        status: true,
        message: "Tasks retrieved successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  createTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?._id as string;
      const taskData = { ...req.body, userId };

      const newTask = await this.taskUseCase.createTask(taskData);

      res.status(201).json({
        status: true,
        message: "Task created successfully",
        data: newTask,
      });
    } catch (error) {
      next(error);
    }
  };

  updateTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?._id as string;
      const taskId = req.params.id as string;
      const taskData = req.body;

      const updatedTask = await this.taskUseCase.updateTask(taskId, userId, taskData);

      res.status(200).json({
        status: true,
        message: "Task updated successfully",
        data: updatedTask,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?._id as string;
      const taskId = req.params.id as string;

      await this.taskUseCase.deleteTask(taskId, userId);

      res.status(200).json({
        status: true,
        message: "Task deleted successfully",
        data: null,
      });
    } catch (error) {
      next(error);
    }
  };

  getDashboardStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?._id as string;
      const stats = await this.taskUseCase.getDashboardStats(userId);

      res.status(200).json({
        status: true,
        message: "Dashboard stats retrieved successfully",
        data: stats,
      });
    } catch (error) {
      next(error);
    }
  };
}
