import React from "react";
import type { DashboardStatsProps } from "./DashboardStatsProps";
import { 
  StatsGrid, 
  StatCard, 
  StatHeader, 
  StatIconWrapper,
  StatLabel, 
  StatValue 
} from "./DashboardStats.styled";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PendingIcon from "@mui/icons-material/Pending";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import { Skeleton, Box } from "@mui/material";

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats, isLoading }) => {
  if (isLoading || !stats) {
    return (
      <StatsGrid>
        {[1, 2, 3, 4, 5].map((item) => (
          <Skeleton key={item} variant="rounded" height={140} sx={{ borderRadius: "16px" }} />
        ))}
      </StatsGrid>
    );
  }

  return (
    <StatsGrid>
      {/* Total Tasks */}
      <StatCard className="group">
        <StatHeader>
          <StatIconWrapper sx={{ backgroundColor: "rgba(0, 61, 155, 0.1)", color: "#003d9b", ".group:hover &": { backgroundColor: "#003d9b", color: "#ffffff" } }}>
            <AssignmentIcon />
          </StatIconWrapper>
        </StatHeader>
        <Box sx={{ mt: "auto" }}>
          <StatLabel>Total Tasks</StatLabel>
          <StatValue>{stats.total}</StatValue>
        </Box>
      </StatCard>

      {/* To Do */}
      <StatCard className="group">
        <StatHeader>
          <StatIconWrapper sx={{ backgroundColor: "rgba(222, 224, 226, 0.5)", color: "#606365", ".group:hover &": { backgroundColor: "#5c5f60", color: "#ffffff" } }}>
            <ListAltIcon />
          </StatIconWrapper>
        </StatHeader>
        <Box sx={{ mt: "auto" }}>
          <StatLabel>To Do</StatLabel>
          <StatValue>{stats.byStatus?.["To Do"] || 0}</StatValue>
        </Box>
      </StatCard>

      {/* In Progress */}
      <StatCard className="group">
        <StatHeader>
          <StatIconWrapper sx={{ backgroundColor: "#e1e8ff", color: "#003d9b", ".group:hover &": { backgroundColor: "#003d9b", color: "#ffffff" } }}>
            <PendingIcon />
          </StatIconWrapper>
        </StatHeader>
        <Box sx={{ mt: "auto" }}>
          <StatLabel>In Progress</StatLabel>
          <StatValue>{stats.byStatus?.["In Progress"] || 0}</StatValue>
        </Box>
      </StatCard>

      {/* Completed */}
      <StatCard className="group">
        <StatHeader>
          <StatIconWrapper sx={{ backgroundColor: "#f0fdf4", color: "#15803d", ".group:hover &": { backgroundColor: "#16a34a", color: "#ffffff" } }}>
            <CheckCircleIcon />
          </StatIconWrapper>
        </StatHeader>
        <Box sx={{ mt: "auto" }}>
          <StatLabel>Completed</StatLabel>
          <StatValue>{stats.byStatus?.["Done"] || 0}</StatValue>
        </Box>
      </StatCard>

      {/* Overdue */}
      <StatCard className="group">
        <StatHeader>
          <StatIconWrapper sx={{ backgroundColor: "rgba(255, 218, 214, 0.4)", color: "#ba1a1a", ".group:hover &": { backgroundColor: "#ba1a1a", color: "#ffffff" } }}>
            <WarningIcon />
          </StatIconWrapper>
        </StatHeader>
        <Box sx={{ mt: "auto" }}>
          <StatLabel>Overdue</StatLabel>
          <StatValue>{stats.overdue || 0}</StatValue>
        </Box>
      </StatCard>
    </StatsGrid>
  );
};
