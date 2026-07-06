import { TaskPriority } from "@/domain/task/enums/TaskPriority";

export interface PriorityBadgeProps {
  priority: TaskPriority | string;
}
