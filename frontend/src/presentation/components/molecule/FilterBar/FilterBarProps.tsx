import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";

export interface FilterBarProps {
  statusFilter: TaskStatus | "All";
  priorityFilter: TaskPriority | "All";
  onStatusChange: (status: TaskStatus | "All") => void;
  onPriorityChange: (priority: TaskPriority | "All") => void;
}
