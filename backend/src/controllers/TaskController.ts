import { Request, Response, NextFunction } from "express";
import { ITaskUseCase } from "../useCases/taskUseCase/ITaskUseCase";
import { IAuthMiddleware } from "../infrastructure/middleware/Auth/IAuthMiddleware";

export class TaskController {
  constructor(
    private authMiddleware: IAuthMiddleware,
    private taskUseCase: ITaskUseCase
  ) {}

  getAllTasks = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    (await this.authMiddleware.verify())(req, res, async (err?: unknown) => {
      if (err) return next(err);
      try {
        const user = req.user!;
        const result = await this.taskUseCase.getTasks(req.query, user);

        res.status(200).json({
          status: true,
          message: "Tasks retrieved successfully",
          data: result,
        });
      } catch (error) {
        next(error);
      }
    });
  };

  createTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    (await this.authMiddleware.verify())(req, res, async (err?: unknown) => {
      if (err) return next(err);
      try {
        const user = req.user!;
        const newTask = await this.taskUseCase.createTask(req.body, user);

        res.status(201).json({
          status: true,
          message: "Task created successfully",
          data: newTask,
        });
      } catch (error) {
        next(error);
      }
    });
  };

  updateTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    (await this.authMiddleware.verify())(req, res, async (err?: unknown) => {
      if (err) return next(err);
      try {
        const user = req.user!;
        const updatedTask = await this.taskUseCase.updateTask(req.params, req.body, user);

        res.status(200).json({
          status: true,
          message: "Task updated successfully",
          data: updatedTask,
        });
      } catch (error) {
        next(error);
      }
    });
  };

  deleteTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    (await this.authMiddleware.verify())(req, res, async (err?: unknown) => {
      if (err) return next(err);
      try {
        const user = req.user!;
        await this.taskUseCase.deleteTask(req.params, user);

        res.status(200).json({
          status: true,
          message: "Task deleted successfully",
          data: null,
        });
      } catch (error) {
        next(error);
      }
    });
  };

  getDashboardStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    (await this.authMiddleware.verify())(req, res, async (err?: unknown) => {
      if (err) return next(err);
      try {
        const user = req.user!;
        const stats = await this.taskUseCase.getDashboardStats(user);

        res.status(200).json({
          status: true,
          message: "Dashboard stats retrieved successfully",
          data: stats,
        });
      } catch (error) {
        next(error);
      }
    });
  };
}
