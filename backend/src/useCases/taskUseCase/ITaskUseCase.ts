import { ITask } from "../../domain/entities/Task";
import { IDashboardStats } from "../../domain/dtos/task/TaskResponseDto";
import {
  GetTasksVariablesDto,
  GetTaskByIdVariablesDto,
  CreateTaskVariablesDto,
  UpdateTaskParamsDto,
  UpdateTaskBodyDto,
  DeleteTaskVariablesDto
} from "../../domain/dtos/task/TaskVariablesDto";
import { IUser } from "../../domain/entities/User";

export interface ITaskUseCase {
  getTasks(params: GetTasksVariablesDto, user: IUser): Promise<{ tasks: ITask[]; total: number }>;
  getTaskById(params: GetTaskByIdVariablesDto, user: IUser): Promise<ITask>;
  createTask(params: CreateTaskVariablesDto, user: IUser): Promise<ITask>;
  updateTask(params: UpdateTaskParamsDto, body: UpdateTaskBodyDto, user: IUser): Promise<ITask>;
  deleteTask(params: DeleteTaskVariablesDto, user: IUser): Promise<void>;
  getDashboardStats(user: IUser): Promise<IDashboardStats>;
}
