import type { ITask } from "@/domain/task/entities/ITask";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";

export interface KanbanBoardProps {
  tasks: ITask[];
  onTaskStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onEditTask: (task: ITask) => void;
  onDeleteTask: (task: ITask) => void;
  onCreateTaskInColumn?: (status: TaskStatus) => void;
}
