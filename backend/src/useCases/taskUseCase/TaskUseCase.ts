import { ITaskUseCase } from "./ITaskUseCase";
import { ITaskEngine } from "../../engine/taskEngine/ITaskEngine";
import { ISocketEngine } from "../../engine/socketEngine/ISocketEngine";
import { ITask } from "../../domain/entities/Task";
import { ICreateTaskDto } from "../../domain/dtos/task/CreateTaskDto";
import { IUpdateTaskDto } from "../../domain/dtos/task/UpdateTaskDto";
import { IGetTasksQueryDto } from "../../domain/dtos/task/GetTasksQueryDto";
import { IDashboardStats } from "../../domain/dtos/task/TaskResponseDto";
import { ApiError } from "../../domain/errors/ApiError";
import { ErrorCodes } from "../../domain/enums/ErrorCodes";
import { TaskStatus } from "../../domain/enums/TaskStatus";
import { TaskPriority } from "../../domain/enums/TaskPriority";
import { IUser } from "../../domain/entities/User";
import { CreateTaskSchema } from "../../infrastructure/validation/task/CreateTaskSchema";
import { UpdateTaskSchema } from "../../infrastructure/validation/task/UpdateTaskSchema";
import { GetTasksQuerySchema } from "../../infrastructure/validation/task/GetTasksQuerySchema";
import {
  GetTasksVariablesDto,
  GetTaskByIdVariablesDto,
  CreateTaskVariablesDto,
  UpdateTaskParamsDto,
  UpdateTaskBodyDto,
  DeleteTaskVariablesDto
} from "../../domain/dtos/task/TaskVariablesDto";

export class TaskUseCase implements ITaskUseCase {
  constructor(
    private taskEngine: ITaskEngine,
    private socketEngine: ISocketEngine
  ) {}

  async getTasks(params: GetTasksVariablesDto, user: IUser): Promise<{ tasks: ITask[]; total: number }> {
    const { error, value } = GetTasksQuerySchema.validate(params, { abortEarly: false, stripUnknown: true });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(d => d.message));
    }

    const query: IGetTasksQueryDto = {
      ...value,
      userId: String(user._id)
    };

    return this.taskEngine.findAllByUser(query);
  }

  async getTaskById(params: GetTaskByIdVariablesDto, user: IUser): Promise<ITask> {
    const taskId = params.id as string;
    const task = await this.taskEngine.findById(taskId, String(user._id));
    if (!task) {
      throw new ApiError(404, "Task not found", ErrorCodes.NOT_FOUND);
    }
    return task;
  }

  async createTask(params: CreateTaskVariablesDto, user: IUser): Promise<ITask> {
    const { error, value } = CreateTaskSchema.validate({ ...params, userId: String(user._id) }, { abortEarly: false, stripUnknown: true });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(d => d.message));
    }

    const data = value as ICreateTaskDto;
    const newTask = await this.taskEngine.create({
      ...data,
      status: data.status || TaskStatus.TODO,
      priority: data.priority || TaskPriority.MEDIUM,
    });

    this.socketEngine.emitTaskCreated(newTask.userId, newTask);
    return newTask;
  }

  async updateTask(params: UpdateTaskParamsDto, body: UpdateTaskBodyDto, user: IUser): Promise<ITask> {
    const { error, value } = UpdateTaskSchema.validate(body, { abortEarly: false, stripUnknown: true });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(d => d.message));
    }

    const taskId = params.id as string;
    const data = value as IUpdateTaskDto;
    const updatedTask = await this.taskEngine.update(taskId, String(user._id), data);
    
    if (!updatedTask) {
      throw new ApiError(404, "Task not found or you do not have permission to edit it", ErrorCodes.NOT_FOUND);
    }

    this.socketEngine.emitTaskUpdated(updatedTask.userId, updatedTask);
    return updatedTask;
  }

  async deleteTask(params: DeleteTaskVariablesDto, user: IUser): Promise<void> {
    const taskId = params.id as string;
    const isDeleted = await this.taskEngine.delete(taskId, String(user._id));
    if (!isDeleted) {
      throw new ApiError(404, "Task not found or you do not have permission to delete it", ErrorCodes.NOT_FOUND);
    }

    this.socketEngine.emitTaskDeleted(String(user._id), taskId);
  }

  async getDashboardStats(user: IUser): Promise<IDashboardStats> {
    return this.taskEngine.getDashboardStats(String(user._id));
  }
}
