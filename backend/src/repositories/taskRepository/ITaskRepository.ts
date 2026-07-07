import { ITask } from "../../domain/entities/Task";
import { IGetTasksQueryDto } from "../../domain/dtos/task/GetTasksQueryDto";
import { IDashboardStats } from "../../domain/dtos/task/TaskResponseDto";

export interface ITaskRepository {
  findAllByUser(query: IGetTasksQueryDto): Promise<{ tasks: ITask[]; total: number }>;
  findById(taskId: string, userId: string): Promise<ITask | null>;
  create(task: Omit<ITask, "_id" | "createdAt" | "updatedAt">): Promise<ITask>;
  update(taskId: string, userId: string, data: Partial<ITask>): Promise<ITask | null>;
  delete(taskId: string, userId: string): Promise<boolean>;
  deleteTasksByUserId(userId: string): Promise<boolean>;
  getDashboardStats(userId: string): Promise<IDashboardStats>;
}
