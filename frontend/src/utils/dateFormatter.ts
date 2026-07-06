import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export const formatDate = (dateString?: string): string => {
  if (!dateString) return "No Date";
  return dayjs(dateString).format("MMM DD, YYYY");
};

export const formatRelativeTime = (dateString?: string): string => {
  if (!dateString) return "";
  return dayjs(dateString).fromNow();
};

export const isOverdue = (dateString?: string): boolean => {
  if (!dateString) return false;
  return dayjs(dateString).isBefore(dayjs(), "day");
};
