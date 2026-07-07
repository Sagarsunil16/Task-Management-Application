import { Box, styled, Table, TableHead, TableRow, TableCell } from "@mui/material";

export const TableContainer = styled(Box)({
  width: "100%",
  backgroundColor: "var(--bg-paper)", // bg-surface-container-lowest
  borderRadius: "12px", // rounded-xl
  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", // shadow-sm
  border: "1px solid var(--border-variant)", // border-outline-variant/50
});

export const CustomTable = styled(Table)({
  width: "100%",
  minWidth: "800px",
  borderCollapse: "collapse",
});

export const CustomTableHead = styled(TableHead)({
  backgroundColor: "var(--hover-bg)", // bg-surface-container-low/50
  borderBottom: "1px solid var(--border-variant)", // border-outline-variant
});

export const CustomTableCellHeader = styled(TableCell)({
  padding: "16px 24px", // px-6 py-4
  fontSize: "12px", // text-xs
  color: "var(--text-secondary)", // text-on-surface-variant
  textTransform: "uppercase",
  fontWeight: 700, // font-bold
  letterSpacing: "0.05em", // tracking-widest
  borderBottom: "none",
});

export const CustomTableRow = styled(TableRow)({
  transition: "all 0.15s ease", // transition-colors duration-150
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "var(--hover-bg)", // hover:bg-surface-container-low/40
    boxShadow: "inset 4px 0 0 0 #003d9b", // hover inset border
  },
  "& .MuiTableCell-root": {
    borderBottomColor: "var(--border-variant-soft)", // divide-outline-variant/30
  },
  "&:hover .action-icons": {
    opacity: 1,
  },
});

export const CustomTableCell = styled(TableCell)({
  padding: "20px 24px", // px-6 py-5
  borderBottom: "1px solid var(--border-variant-soft)",
});

export const TaskTitleText = styled("span")({
  fontSize: "16px", // text-base
  fontWeight: 700, // font-bold
  color: "var(--text-primary)", // text-on-surface
  lineHeight: 1.375, // leading-snug
});

export const TaskDescText = styled("span")({
  fontSize: "14px", // text-sm
  color: "var(--text-secondary)", // text-on-surface-variant
  marginTop: "2px", // mt-0.5
  display: "-webkit-box",
  WebkitLineClamp: 1,
  WebkitBoxOrient: "vertical",
  overflow: "hidden", // line-clamp-1
});

export const PriorityPill = styled(Box, {
  shouldForwardProp: (property) => property !== "type",
})<{ type: 'low' | 'medium' | 'high' }>(({ type }) => {
  const isHigh = type === 'high';
  const isMed = type === 'medium';
  return {
    padding: "2px 10px", // px-2.5 py-0.5
    borderRadius: "4px", // rounded
    fontSize: "10px", // text-[10px]
    fontWeight: 900, // font-black
    textTransform: "uppercase",
    letterSpacing: "-0.05em", // tracking-tighter
    display: "inline-block",
    backgroundColor: isHigh ? "rgba(186, 26, 26, 0.1)" : isMed ? "rgba(123, 38, 0, 0.1)" : "var(--bg-surface-high)", // bg-error/10 | bg-tertiary/10 | bg-secondary-container/30
    color: isHigh ? "#ba1a1a" : isMed ? "#7b2600" : "var(--text-outline)", // text-error | text-tertiary | text-secondary
    border: `1px solid ${isHigh ? "rgba(186, 26, 26, 0.2)" : isMed ? "rgba(123, 38, 0, 0.2)" : "var(--border-variant)"}`,
  };
});

export const StatusIndicator = styled(Box, {
  shouldForwardProp: (property) => property !== "type" && property !== "isDone",
})<{ type: 'todo' | 'in-progress' | 'done', isDone?: boolean }>(({ type }) => {
  const color = type === 'todo' ? '#003d9b' : type === 'in-progress' ? '#7b2600' : 'var(--text-outline)';
  return {
    display: "flex",
    alignItems: "center",
    gap: "8px", // gap-2
    color: color,
  };
});

export const StatusDot = styled(Box, {
  shouldForwardProp: (property) => property !== "type",
})<{ type: 'todo' | 'in-progress' }>(({ type }) => {
  const color = type === 'todo' ? '#003d9b' : '#7b2600';
  const ringColor = type === 'todo' ? 'rgba(0, 61, 155, 0.1)' : 'rgba(123, 38, 0, 0.1)';
  return {
    width: "8px", // w-2
    height: "8px", // h-2
    borderRadius: "50%",
    backgroundColor: color,
    boxShadow: `0 0 0 4px ${ringColor}`, // ring-4
  };
});

export const ActionIcons = styled(Box)(() => ({
  display: "flex",
  justifyContent: "flex-end",
  gap: "4px", // gap-1
  opacity: 1, // Always show
  transition: "opacity 0.2s ease",
}));

export const ActionButton = styled("button", {
  shouldForwardProp: (property) => property !== "btnType",
})<{ btnType: 'edit' | 'delete' }>(({ btnType }) => {
  const isDelete = btnType === 'delete';
  return {
    width: "32px", // w-8
    height: "32px", // h-8
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px", // rounded-lg
    color: isDelete ? "#ba1a1a" : "#003d9b", // text-error : text-primary
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
    "&:hover": {
      backgroundColor: isDelete ? "rgba(186, 26, 26, 0.2)" : "rgba(0, 82, 204, 0.2)", // hover:bg-error-container/20 : hover:bg-primary-container/20
    }
  };
});

export const FooterSection = styled(Box)(({ theme }) => ({
  padding: "16px 24px", // px-6 py-4
  backgroundColor: "var(--bg-surface-low)", // bg-surface-container-low
  borderTop: "1px solid var(--border-variant)", // border-t border-outline-variant
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "16px",
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
    justifyContent: "space-between",
  }
}));
