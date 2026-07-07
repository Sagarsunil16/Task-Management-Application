import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import type { TaskStatus } from "@/domain/task/enums/TaskStatus";

export interface TaskFormProps {
  open: boolean;
  task?: ITask | null; // If null, it's create mode. If task, it's edit mode.
  onClose: () => void;
  onSubmit: (data: CreateTaskDto) => Promise<void> | void;
  isLoading?: boolean;
  initialStatus?: TaskStatus;
}
