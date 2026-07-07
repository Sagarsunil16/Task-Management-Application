import { TaskStatus } from "../../enums/TaskStatus";
import { TaskPriority } from "../../enums/TaskPriority";

export interface IGetTasksQueryDto {
  userId: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  sortBy?: string; // e.g. "dueDate", "createdAt"
  order?: "asc" | "desc";
  page?: number;
  limit?: number;
  search?: string;
}
