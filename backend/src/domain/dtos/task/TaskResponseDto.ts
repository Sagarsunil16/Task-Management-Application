import { TaskStatus } from "../../enums/TaskStatus";
import { TaskPriority } from "../../enums/TaskPriority";
import { ITask } from "../../entities/Task";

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
