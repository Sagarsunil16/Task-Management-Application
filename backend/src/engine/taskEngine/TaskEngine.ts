import { ITaskEngine } from "./ITaskEngine";
import { ITaskRepository } from "../../repositories/taskRepository/ITaskRepository";
import { ITask } from "../../domain/entities/Task";
import { IGetTasksQueryDto } from "../../domain/dtos/task/GetTasksQueryDto";
import { IDashboardStats } from "../../domain/dtos/task/TaskResponseDto";

export class TaskEngine implements ITaskEngine {
  constructor(private taskRepository: ITaskRepository) {}

  async findAllByUser(query: IGetTasksQueryDto): Promise<{ tasks: ITask[]; total: number }> {
    return this.taskRepository.findAllByUser(query);
  }

  async findById(taskId: string, userId: string): Promise<ITask | null> {
    return this.taskRepository.findById(taskId, userId);
  }

  async create(task: Omit<ITask, "_id" | "createdAt" | "updatedAt">): Promise<ITask> {
    return this.taskRepository.create(task);
  }

  async update(taskId: string, userId: string, data: Partial<ITask>): Promise<ITask | null> {
    return this.taskRepository.update(taskId, userId, data);
  }

  async delete(taskId: string, userId: string): Promise<boolean> {
    return this.taskRepository.delete(taskId, userId);
  }

  async deleteTasksByUserId(userId: string): Promise<boolean> {
    return this.taskRepository.deleteTasksByUserId(userId);
  }

  async getDashboardStats(userId: string): Promise<IDashboardStats> {
    return this.taskRepository.getDashboardStats(userId);
  }
}
