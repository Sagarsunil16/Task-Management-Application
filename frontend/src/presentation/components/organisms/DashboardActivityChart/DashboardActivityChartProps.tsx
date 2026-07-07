import type { IDashboardActivityPoint } from "@/infrastructure/repositories/task/dtos/DashboardStatsDto";

export interface DashboardActivityChartProps {
  activity: IDashboardActivityPoint[];
  isLoading: boolean;
}
