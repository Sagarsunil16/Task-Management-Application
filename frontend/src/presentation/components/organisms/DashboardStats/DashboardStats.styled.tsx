import { Box, styled, Typography } from "@mui/material";

export const StatsGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(1, 1fr)",
  gap: "24px", // gap-6
  marginBottom: "40px", // mb-10
  minWidth: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(2, 1fr)",
  },
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "repeat(5, 1fr)",
  },
}));

export const StatCard = styled(Box)(() => ({
  background: "var(--glass-card)", // glass-card
  backdropFilter: "blur(12px)",
  border: "1px solid var(--glass-border)",
  boxShadow: "0 4px 20px -2px rgba(0, 61, 155, 0.05)",
  padding: "24px", // p-6
  borderRadius: "16px", // rounded-xxl (1rem = 16px)
  cursor: "default",
  display: "flex",
  flexDirection: "column",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)", // premium-hover
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 12px 30px -4px rgba(0, 61, 155, 0.12)",
  },
}));

export const StatHeader = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "16px", // mb-4
}));

export const StatIconWrapper = styled(Box)(() => ({
  padding: "12px", // p-3
  borderRadius: "12px", // rounded-xl
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s ease",
}));

export const StatBadge = styled(Box)(() => ({
  fontSize: "12px", // text-xs
  fontWeight: 700, // font-bold
  padding: "4px 8px", // px-2 py-1
  borderRadius: "9999px", // rounded-full
}));

export const StatLabel = styled(Typography)(() => ({
  color: "var(--text-secondary)", // text-on-surface-variant
  fontSize: "12px", // text-xs
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.05em", // tracking-wider
  marginBottom: "4px", // mb-1
}));

export const StatValue = styled(Typography)(() => ({
  fontSize: "30px", // text-3xl
  fontWeight: 700,
  color: "var(--text-primary)", // text-on-surface
  lineHeight: 1,
}));
