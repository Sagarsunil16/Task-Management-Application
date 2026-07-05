import { ITask } from "../../domain/entities/Task";
import { ICreateTaskDto } from "../../domain/dtos/task/CreateTaskDto";
import { IUpdateTaskDto } from "../../domain/dtos/task/UpdateTaskDto";
import { IGetTasksQueryDto } from "../../domain/dtos/task/GetTasksQueryDto";

export interface ITaskUseCase {
  getTasks(query: IGetTasksQueryDto): Promise<{ tasks: ITask[]; total: number }>;
  getTaskById(taskId: string, userId: string): Promise<ITask>;
  createTask(data: ICreateTaskDto): Promise<ITask>;
  updateTask(taskId: string, userId: string, data: IUpdateTaskDto): Promise<ITask>;
  deleteTask(taskId: string, userId: string): Promise<void>;
  getDashboardStats(userId: string): Promise<any>;
}
