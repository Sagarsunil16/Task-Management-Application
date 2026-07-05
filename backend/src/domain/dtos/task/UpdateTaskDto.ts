import { TaskStatus } from "../../enums/TaskStatus";
import { TaskPriority } from "../../enums/TaskPriority";

export interface IUpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
}
