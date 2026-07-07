import { Box, Typography, styled } from "@mui/material";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";

export const CardWrapper = styled(Box, {
  shouldForwardProp: (property) => property !== "priority" && property !== "status",
})<{ priority: TaskPriority; status: TaskStatus }>(({ priority, status }) => {
  const isHighPriority = priority === TaskPriority.HIGH && status !== TaskStatus.DONE;
  const isDone = status === TaskStatus.DONE;

  return {
    backgroundColor: "var(--glass-card)", // glass-card
    backdropFilter: "blur(8px)",
    borderRadius: "12px", // rounded-xl
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    border: isHighPriority 
      ? "1px solid rgba(186, 26, 26, 0.2)" 
      : "1px solid var(--glass-border)",
    boxShadow: isHighPriority
      ? "0 0 0 1px rgba(186, 26, 26, 0.1), 0 0 12px rgba(186, 26, 26, 0.05)" // high-priority-glow
      : "0px 1px 3px rgba(0, 61, 155, 0.05), 0px 1px 2px rgba(0, 61, 155, 0.03)", // tonal-elevation-1
    transition: "all 0.2s ease",
    cursor: "grab",
    position: "relative",
    opacity: isDone ? 0.6 : 1,
    filter: isDone ? "grayscale(0.2)" : "none",
    "&:active": {
      cursor: "grabbing",
    },
    "&:hover": {
      boxShadow: "0px 8px 16px -4px rgba(0, 61, 155, 0.1)", // tonal-elevation-2
      opacity: 1,
      filter: "none",
    },
    "&:hover .task-card-drag": {
      opacity: 1,
    },
    "&:hover .task-card-actions": {
      opacity: 1,
    },
  };
});

export const HeaderBox = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "12px", // mb-3
});

export const CardBadge = styled(Box, {
  shouldForwardProp: (property) => property !== "type",
})<{ type: 'high' | 'medium' | 'low' | 'done' }>(({ type }) => {
  let bg = "var(--bg-surface-high)"; // surface-container-highest
  let color = "var(--text-secondary)"; // on-surface-variant
  let textDecoration = "none";

  if (type === "high") {
    bg = "#ffdad6"; // error-container
    color = "#93000a"; // on-error-container
  } else if (type === "done") {
    color = "var(--text-outline)"; // outline
    textDecoration = "line-through";
  }

  return {
    backgroundColor: bg,
    color: color,
    padding: "2px 8px", // px-2 py-0.5
    borderRadius: "4px", // rounded
    fontSize: "10px", // text-[10px]
    fontWeight: 700, // font-bold
    textTransform: "uppercase", // uppercase
    letterSpacing: "0.05em", // tracking-wider
    textDecoration,
  };
});

export const DragIconWrapper = styled(Box)({
  color: "var(--text-outline)", // text-outline/40
  opacity: 0,
  transition: "opacity 0.2s ease",
  display: "flex",
  alignItems: "center",
});

export const Title = styled(Typography, {
  shouldForwardProp: (property) => property !== "isDone",
})<{ isDone?: boolean }>(({ isDone }) => ({
  color: isDone ? "var(--text-outline)" : "var(--text-primary)", // text-on-surface
  fontSize: "16px", // text-body-md
  fontWeight: 700, // font-bold
  lineHeight: 1.5,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  textDecoration: isDone ? "line-through" : "none",
}));

export const DescriptionText = styled(Typography, {
  shouldForwardProp: (property) => property !== "isDone",
})<{ isDone?: boolean }>(({ isDone }) => ({
  color: "var(--text-secondary)", // text-on-surface-variant
  fontSize: "12px", // text-label-sm
  lineHeight: 1.5,
  display: "-webkit-box",
  WebkitLineClamp: 2, // line-clamp-2
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  textDecoration: isDone ? "line-through" : "none",
  "& p": {
    margin: 0,
    padding: 0,
  }
}));

export const FooterBox = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "auto",
});

export const DateText = styled(Typography, {
  shouldForwardProp: (property) => property !== "isoverdue" && property !== "isDone",
})<{ isoverdue?: boolean; isDone?: boolean }>(({ isoverdue, isDone }) => {
  let color = "var(--text-outline)"; // text-outline
  let fontWeight = 400;

  if (isDone) {
    color = "#059669"; // emerald-600 (from design)
    fontWeight = 700;
  } else if (isoverdue) {
    color = "#ba1a1a"; // error.main
    fontWeight = 600;
  }

  return {
    fontSize: "12px",
    color,
    fontWeight,
    display: "flex",
    alignItems: "center",
    gap: "6px", // gap-1.5
  };
});

export const ActionsBox = styled(Box)({
  display: "flex",
  gap: "4px",
});
