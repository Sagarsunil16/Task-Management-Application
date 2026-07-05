import { ITaskUseCase } from "./ITaskUseCase";
import { ITaskEngine } from "../../engine/taskEngine/ITaskEngine";
import { ISocketEngine } from "../../engine/socketEngine/ISocketEngine";
import { ITask } from "../../domain/entities/Task";
import { ICreateTaskDto } from "../../domain/dtos/task/CreateTaskDto";
import { IUpdateTaskDto } from "../../domain/dtos/task/UpdateTaskDto";
import { IGetTasksQueryDto } from "../../domain/dtos/task/GetTasksQueryDto";
import { ApiError } from "../../domain/errors/ApiError";
import { ErrorCodes } from "../../domain/enums/ErrorCodes";
import { CreateTaskSchema } from "../../infrastructure/validation/task/CreateTaskSchema";
import { UpdateTaskSchema } from "../../infrastructure/validation/task/UpdateTaskSchema";
import { TaskStatus } from "../../domain/enums/TaskStatus";
import { TaskPriority } from "../../domain/enums/TaskPriority";

export class TaskUseCase implements ITaskUseCase {
  constructor(
    private taskEngine: ITaskEngine,
    private socketEngine: ISocketEngine
  ) {}

  async getTasks(query: IGetTasksQueryDto): Promise<{ tasks: ITask[]; total: number }> {
    return this.taskEngine.findAllByUser(query);
  }

  async getTaskById(taskId: string, userId: string): Promise<ITask> {
    const task = await this.taskEngine.findById(taskId, userId);
    if (!task) {
      throw new ApiError(404, "Task not found", ErrorCodes.NOT_FOUND);
    }
    return task;
  }

  async createTask(data: ICreateTaskDto): Promise<ITask> {
    const { error } = CreateTaskSchema.validate(data);
    if (error) {
      throw new ApiError(400, error.details[0].message, ErrorCodes.BAD_REQUEST);
    }

    const newTask = await this.taskEngine.create({
      ...data,
      status: data.status || TaskStatus.TODO,
      priority: data.priority || TaskPriority.MEDIUM,
    });

    this.socketEngine.emitTaskCreated(newTask.userId, newTask);
    return newTask;
  }

  async updateTask(taskId: string, userId: string, data: IUpdateTaskDto): Promise<ITask> {
    const { error } = UpdateTaskSchema.validate(data);
    if (error) {
      throw new ApiError(400, error.details[0].message, ErrorCodes.BAD_REQUEST);
    }

    const updatedTask = await this.taskEngine.update(taskId, userId, data);
    if (!updatedTask) {
      throw new ApiError(404, "Task not found or you do not have permission to edit it", ErrorCodes.NOT_FOUND);
    }

    this.socketEngine.emitTaskUpdated(updatedTask.userId, updatedTask);
    return updatedTask;
  }

  async deleteTask(taskId: string, userId: string): Promise<void> {
    const isDeleted = await this.taskEngine.delete(taskId, userId);
    if (!isDeleted) {
      throw new ApiError(404, "Task not found or you do not have permission to delete it", ErrorCodes.NOT_FOUND);
    }

    this.socketEngine.emitTaskDeleted(userId, taskId);
  }

  async getDashboardStats(userId: string): Promise<any> {
    return this.taskEngine.getDashboardStats(userId);
  }
}
