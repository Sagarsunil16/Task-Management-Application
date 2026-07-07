import type { ITask } from "@/domain/task/entities/ITask";

export interface TaskListProps {
  tasks: ITask[];
  isLoading?: boolean;
  currentPage?: number;
  pageSize?: number;
  totalTasks?: number;
  onPageChange?: (page: number) => void;
  onEditTask: (task: ITask) => void;
  onDeleteTask: (task: ITask) => void;
}
