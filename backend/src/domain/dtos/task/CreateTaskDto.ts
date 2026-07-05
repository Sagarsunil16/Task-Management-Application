import { TaskStatus } from "../../enums/TaskStatus";
import { TaskPriority } from "../../enums/TaskPriority";

export interface ICreateTaskDto {
  userId: string;
  title: string;
  description?: string;
  status?: TaskStatus; // Optional on creation, defaults to To Do
  priority?: TaskPriority; // Optional, defaults to Medium
  dueDate?: Date;
}
