import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import type { DashboardActivityChartProps } from "./DashboardActivityChartProps";
import { ActivityBar, BarGroup, ChartArea, DayColumn, LegendDot } from "./DashboardActivityChart.styled";

const CREATED_COLOR = "#003d9b";
const COMPLETED_COLOR = "#15803d";

export const DashboardActivityChart: React.FC<DashboardActivityChartProps> = ({ activity, isLoading }) => {
  const maximum = Math.max(1, ...activity.flatMap((point) => [point.created, point.completed]));

  if (isLoading) {
    return <Box sx={{ display: "grid", flex: 1, placeItems: "center", minHeight: 280 }}><CircularProgress /></Box>;
  }

  return (
    <>
      <Box sx={{ display: "flex", gap: 3, mt: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <LegendDot dotColor={CREATED_COLOR} /><Typography variant="caption">Created</Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <LegendDot dotColor={COMPLETED_COLOR} /><Typography variant="caption">Completed</Typography>
        </Box>
      </Box>
      <ChartArea role="img" aria-label="Tasks created and completed during the last seven days">
        {activity.map((point) => {
          const label = new Date(`${point.date}T00:00:00Z`).toLocaleDateString(undefined, { weekday: "short", timeZone: "UTC" });
          return (
            <DayColumn key={point.date} title={`${label}: ${point.created} created, ${point.completed} completed`}>
              <BarGroup>
                <ActivityBar barColor={CREATED_COLOR} barHeight={(point.created / maximum) * 100} />
                <ActivityBar barColor={COMPLETED_COLOR} barHeight={(point.completed / maximum) * 100} />
              </BarGroup>
              <Typography sx={{ mt: 1, color: "var(--text-secondary)", fontSize: 12 }}>{label}</Typography>
            </DayColumn>
          );
        })}
      </ChartArea>
    </>
  );
};
