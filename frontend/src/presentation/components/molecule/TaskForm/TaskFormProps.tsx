import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";

export interface TaskFormProps {
  open: boolean;
  task?: ITask | null; // If null, it's create mode. If task, it's edit mode.
  onClose: () => void;
  onSubmit: (data: CreateTaskDto) => void;
  isLoading?: boolean;
}
