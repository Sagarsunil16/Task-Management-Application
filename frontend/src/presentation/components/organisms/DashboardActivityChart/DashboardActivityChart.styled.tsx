import { Box, styled } from "@mui/material";

export const ChartArea = styled(Box)({
  display: "flex",
  alignItems: "flex-end",
  flex: 1,
  minHeight: "280px",
  gap: "clamp(10px, 3vw, 28px)",
  padding: "28px 8px 0",
  borderBottom: "1px solid var(--border-variant)",
  backgroundImage: "linear-gradient(to bottom, var(--border-variant-soft) 1px, transparent 1px)",
  backgroundSize: "100% 25%",
});

export const DayColumn = styled(Box)({
  display: "flex",
  flex: 1,
  height: "100%",
  minWidth: 0,
  flexDirection: "column",
  justifyContent: "flex-end",
  alignItems: "center",
});

export const BarGroup = styled(Box)({
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  gap: "4px",
  width: "100%",
  height: "calc(100% - 32px)",
});

export const ActivityBar = styled(Box, {
  shouldForwardProp: (prop) => prop !== "barColor" && prop !== "barHeight",
})<{ barColor: string; barHeight: number }>(({ barColor, barHeight }) => ({
  width: "min(18px, 38%)",
  height: `${barHeight}%`,
  minHeight: barHeight > 0 ? "6px" : 0,
  borderRadius: "6px 6px 2px 2px",
  backgroundColor: barColor,
  transition: "height 300ms ease",
}));

export const LegendDot = styled(Box, {
  shouldForwardProp: (prop) => prop !== "dotColor",
})<{ dotColor: string }>(({ dotColor }) => ({
  width: 9,
  height: 9,
  borderRadius: "50%",
  backgroundColor: dotColor,
}));
