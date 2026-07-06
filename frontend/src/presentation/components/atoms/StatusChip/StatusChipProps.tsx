import { TaskStatus } from "@/domain/task/enums/TaskStatus";

export interface StatusChipProps {
  status: TaskStatus | string;
}
