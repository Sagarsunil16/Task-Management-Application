import { Box, styled, Typography } from "@mui/material";

export const FilterContainer = styled("section")(({ theme }) => ({
  backgroundColor: "var(--bg-paper)", // bg-surface-container-lowest
  padding: "16px", // p-4
  borderRadius: "12px", // rounded-xl
  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", // shadow-sm
  border: "1px solid var(--border-variant)", // border-outline-variant/50
  marginBottom: "24px", // mb-6
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: "16px", // gap-4
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  }
}));

export const FilterGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "8px", // gap-2
  [theme.breakpoints.up("sm")]: {
    justifyContent: "flex-start",
  }
}));

export const FilterLabel = styled(Typography)({
  fontSize: "12px", // text-xs
  fontWeight: 600, // font-semibold
  color: "var(--text-secondary)", // text-on-surface-variant
  textTransform: "uppercase",
  letterSpacing: "0.05em", // tracking-wider
});

export const NativeSelect = styled("select")(({ theme }) => ({
  backgroundColor: "var(--bg-default)", // bg-surface
  border: "1px solid var(--border-variant)", // border-outline-variant
  borderRadius: "8px", // rounded-lg
  padding: "6px 12px", // px-3 py-1.5
  fontSize: "14px", // text-sm
  outline: "none",
  color: "var(--text-primary)", // text-on-surface
  fontFamily: "inherit",
  transition: "all 0.2s ease",
  flex: 1,
  marginLeft: "16px",
  "&:focus": {
    boxShadow: "0 0 0 2px rgba(0, 61, 155, 0.2)", // focus:ring-primary/20
    borderColor: "#003d9b", // focus:border-primary
  },
  [theme.breakpoints.up("sm")]: {
    flex: "none",
    marginLeft: 0,
  }
}));

export const AdvancedButton = styled("button")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px", // gap-1.5
  padding: "8px 16px", // px-4 py-2
  backgroundColor: "var(--hover-bg)", // bg-surface-container-high
  color: "var(--text-secondary)", // text-on-surface-variant
  borderRadius: "8px", // rounded-lg
  fontSize: "14px", // text-sm
  fontWeight: 600, // font-semibold
  border: "1px solid var(--border-variant-soft)", // border-outline-variant/30
  cursor: "pointer",
  transition: "all 0.2s ease",
  fontFamily: "inherit",
  "&:hover": {
    backgroundColor: "var(--bg-surface-high)", // hover:bg-surface-container-highest
  }
}));
