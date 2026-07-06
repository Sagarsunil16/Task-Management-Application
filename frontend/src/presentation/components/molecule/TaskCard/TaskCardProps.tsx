import type { MouseEvent } from "react";
import type { ITask } from "@/domain/task/entities/ITask";

export interface TaskCardProps {
  task: ITask;
  onClick?: () => void;
  onEdit?: (e: MouseEvent) => void;
  onDelete?: (e: MouseEvent) => void;
}
