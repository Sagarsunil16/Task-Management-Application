import type { ITask } from "@/domain/task/entities/ITask";

export interface TaskListProps {
  tasks: ITask[];
  isLoading?: boolean;
  onEditTask: (task: ITask) => void;
  onDeleteTask: (task: ITask) => void;
}
