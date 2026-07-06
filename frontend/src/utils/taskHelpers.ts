import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import { themeColors } from "@/presentation/theme/themeColor";

export const getStatusColor = (status: TaskStatus | string): string => {
  switch (status) {
    case TaskStatus.TODO:
      return themeColors.info.main; // Blue
    case TaskStatus.IN_PROGRESS:
      return themeColors.warning.main; // Orange
    case TaskStatus.DONE:
      return themeColors.success.main; // Green
    default:
      return themeColors.text.lightSecondary;
  }
};

export const getPriorityColor = (priority: TaskPriority | string): string => {
  switch (priority) {
    case TaskPriority.LOW:
      return themeColors.success.main; // Green
    case TaskPriority.MEDIUM:
      return themeColors.warning.main; // Orange
    case TaskPriority.HIGH:
      return themeColors.error.main; // Red
    default:
      return themeColors.text.lightSecondary;
  }
};
