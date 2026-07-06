import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";

export interface CreateTaskDto {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
}
