import { IDashboardStats } from "@/infrastructure/repositories/task/dtos/DashboardStatsDto";

export interface DashboardStatsProps {
  stats: IDashboardStats | null;
  isLoading?: boolean;
}
