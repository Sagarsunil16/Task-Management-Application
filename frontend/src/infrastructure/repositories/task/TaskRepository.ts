import { axiosInstance } from "@/infrastructure/core/axios/instance";
import { ITask } from "@/domain/task/entities/ITask";


import type { CreateTaskDto } from "./dtos/CreateTaskDto";
import type { UpdateTaskDto } from "./dtos/UpdateTaskDto";
import type { IDashboardStats } from "./dtos/DashboardStatsDto";

export interface TaskQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  priority?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}

export class TaskRepository {
  static async getAllTasks(params?: TaskQueryParams): Promise<{ tasks: ITask[], total: number }> {
    const url = "/tasks";
    const response = await axiosInstance.get<{ success: boolean; data: { tasks: ITask[]; total: number } }>(url, { params });
    return response.data.data;
  }

  static async createTask(data: CreateTaskDto): Promise<ITask> {
    const response = await axiosInstance.post<{ success: boolean; data: ITask }>("/tasks", data);
    return response.data.data;
  }

  static async updateTask(taskId: string, data: UpdateTaskDto): Promise<ITask> {
    const response = await axiosInstance.put<{ success: boolean; data: ITask }>(`/tasks/${taskId}`, data);
    return response.data.data;
  }

  static async deleteTask(taskId: string): Promise<void> {
    await axiosInstance.delete(`/tasks/${taskId}`);
  }

  static async getDashboardStats(): Promise<IDashboardStats> {
    const response = await axiosInstance.get<{ success: boolean; data: IDashboardStats }>("/tasks/dashboard");
    return response.data.data;
  }
}
