import { TaskStatus } from "../../enums/TaskStatus";
import { TaskPriority } from "../../enums/TaskPriority";

export interface IDashboardStats {
  total: number;
  overdue: number;
  byStatus: Partial<Record<TaskStatus, number>>;
  byPriority: Partial<Record<TaskPriority, number>>;
}
