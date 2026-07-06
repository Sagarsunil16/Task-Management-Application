import React from "react";
import type { DashboardStatsProps } from "./DashboardStatsProps";
import { StatsGrid } from "./DashboardStats.styled";
import { DashboardStatsCard } from "../../atoms/DashboardStatsCard/DashboardStatsCard";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { themeColors } from "@/presentation/theme/themeColor";
import { Skeleton } from "@mui/material";

// Icons
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats, isLoading }) => {
  if (isLoading || !stats) {
    return (
      <StatsGrid>
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} variant="rectangular" height={130} sx={{ borderRadius: "16px" }} />
        ))}
      </StatsGrid>
    );
  }

  const todoCount = stats.byStatus[TaskStatus.TODO] || 0;
  const inProgressCount = stats.byStatus[TaskStatus.IN_PROGRESS] || 0;
  const doneCount = stats.byStatus[TaskStatus.DONE] || 0;

  // Let's assume total overdue is not in stats currently, we just show "In Progress" instead of a 4th card, or maybe we can map high priority as the 4th card.
  // Wait, let's use Total, To Do, In Progress, Done as the 4 cards.

  return (
    <StatsGrid>
      <DashboardStatsCard
        title="Total Tasks"
        count={stats.total}
        icon={<FormatListBulletedIcon />}
        color={themeColors.primary.main}
      />
      <DashboardStatsCard
        title="To Do"
        count={todoCount}
        icon={<AccessTimeIcon />}
        color={themeColors.info.main}
      />
      <DashboardStatsCard
        title="In Progress"
        count={inProgressCount}
        icon={<WarningAmberIcon />}
        color={themeColors.warning.main}
      />
      <DashboardStatsCard
        title="Completed"
        count={doneCount}
        icon={<CheckCircleOutlinedIcon />}
        color={themeColors.success.main}
      />
    </StatsGrid>
  );
};
