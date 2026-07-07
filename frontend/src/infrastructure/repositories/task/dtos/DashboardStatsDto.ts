import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import type { ITask } from "@/domain/task/entities/ITask";

export interface IDashboardActivityPoint {
  date: string;
  created: number;
  completed: number;
}

export interface IDashboardStats {
  total: number;
  overdue: number;
  byStatus: Partial<Record<TaskStatus, number>>;
  byPriority: Partial<Record<TaskPriority, number>>;
  recentActivity: ITask[];
  activity: IDashboardActivityPoint[];
}
