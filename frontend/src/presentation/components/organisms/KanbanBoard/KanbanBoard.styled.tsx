import { Box, Typography, styled } from "@mui/material";

export const BoardContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column", // Stacked vertically on mobile — enables drag-and-drop between columns
  gap: "16px",
  paddingBottom: "16px",
  alignItems: "stretch",
  width: "100%",
  minWidth: 0,
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
    alignItems: "start",
    gap: "24px",
    height: "100%",
    minHeight: "500px",
  },
}));

export const ColumnContainer = styled(Box)(({ theme }) => ({
  backgroundColor: "var(--bg-surface-low)",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  border: "1px solid var(--border-variant-soft)",
  padding: "12px",
  overflowY: "auto",
  // Mobile: auto height (expands to show all tasks)
  maxHeight: "60vh",
  [theme.breakpoints.up("md")]: {
    flex: 1,
    padding: "16px",
    height: "calc(100vh - 160px)",
    maxHeight: "none",
  }
}));

export const ColumnHeader = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "24px", // mb-6
  padding: "0 4px", // px-1
});

export const ColumnTitle = styled(Typography)({
  fontWeight: 700, // font-bold
  fontSize: "16px", // text-body-md
  color: "var(--text-primary)", // text-on-surface
});

export const TaskCountBadge = styled(Box)<{ type: 'todo' | 'in-progress' | 'done' }>(({ type }) => {
  let bg = "var(--bg-surface-high)"; // surface-container-highest (Todo)
  let color = "var(--text-secondary)"; // on-surface-variant (Todo)

  if (type === "in-progress") {
    bg = "rgba(0, 61, 155, 0.1)"; // primary/10
    color = "#003d9b"; // primary
  } else if (type === "done") {
    bg = "rgba(16, 185, 129, 0.1)"; // emerald-500/10
    color = "#059669"; // emerald-600
  }

  return {
    backgroundColor: bg,
    color,
    borderRadius: "9999px",
    padding: "2px 8px", // px-2 py-0.5
    fontSize: "12px", // text-label-sm
    fontWeight: 700, // font-bold
  };
});

export const ColumnBody = styled(Box)<{ isdraggingover: boolean }>(({ isdraggingover }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: "16px", // gap-4
  overflowY: "auto",
  marginBottom: "16px", // mb-4
  minHeight: "150px",
  backgroundColor: isdraggingover ? "rgba(0, 61, 155, 0.05)" : "transparent",
  borderRadius: "8px",
  transition: "background-color 0.2s ease",
  padding: isdraggingover ? "8px" : "0", // visual padding when dragging over
}));

export const DraggableTaskWrapper = styled(Box)<{ isdragging: boolean }>(({ isdragging }) => ({
  opacity: isdragging ? 0.9 : 1,
  transform: isdragging ? "scale(1.02) rotate(1deg)" : "scale(1)",
  transition: "transform 0.1s ease, opacity 0.1s ease",
  "& .task-card-drag": {
    opacity: isdragging ? 1 : undefined,
  },
}));

export const AddTaskButton = styled("button")({
  marginTop: "auto",
  width: "100%",
  padding: "12px", // py-3
  borderRadius: "12px", // rounded-xl
  border: "2px dashed var(--border-variant)", // border-outline-variant
  backgroundColor: "transparent",
  color: "var(--text-outline)", // text-outline
  transition: "all 0.2s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px", // gap-2
  fontSize: "12px", // text-label-sm
  fontWeight: 700, // font-bold
  cursor: "pointer",
  "&:hover": {
    borderColor: "#003d9b", // hover:border-primary
    backgroundColor: "rgba(0, 61, 155, 0.05)", // hover:bg-primary/5
    color: "#003d9b", // hover:text-primary
  }
});
