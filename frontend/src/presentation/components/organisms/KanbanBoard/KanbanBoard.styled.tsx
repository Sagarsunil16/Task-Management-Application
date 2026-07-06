import { Box, Typography, styled } from "@mui/material";

export const BoardContainer = styled(Box)({
  display: "flex",
  gap: "24px",
  height: "100%",
  minHeight: "500px",
  overflowX: "auto",
  paddingBottom: "16px",
});

export const ColumnContainer = styled(Box)(({ theme }) => ({
  flex: "1 1 320px",
  minWidth: "320px",
  backgroundColor: theme.palette.background.default,
  borderRadius: "16px",
  display: "flex",
  flexDirection: "column",
  maxHeight: "100%",
}));

export const ColumnHeader = styled(Box)(({ theme }) => ({
  padding: "16px",
  borderBottom: `1px solid ${theme.palette.divider}`,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

export const ColumnTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "15px",
  color: theme.palette.text.primary,
}));

export const TaskCountBadge = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.action.hover,
  color: theme.palette.text.secondary,
  borderRadius: "9999px",
  padding: "2px 8px",
  fontSize: "12px",
  fontWeight: 600,
}));

export const ColumnBody = styled(Box)<{ isdraggingover: boolean }>(({ theme, isdraggingover }) => ({
  padding: "16px",
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  overflowY: "auto",
  backgroundColor: isdraggingover ? theme.palette.action.hover : "transparent",
  transition: "background-color 0.2s ease",
  minHeight: "150px",
}));

export const DraggableTaskWrapper = styled(Box)<{ isdragging: boolean }>(({ isdragging }) => ({
  opacity: isdragging ? 0.9 : 1,
  transform: isdragging ? "scale(1.02)" : "scale(1)",
  transition: "transform 0.1s ease, opacity 0.1s ease",
}));
