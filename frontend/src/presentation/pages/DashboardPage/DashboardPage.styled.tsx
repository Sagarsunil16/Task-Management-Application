import { Box, Typography, Button, styled } from "@mui/material";

export const PageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  width: "100%",
  minWidth: 0,
});

export const PageHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "32px",
  flexDirection: "column",
  gap: "16px",
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: "40px",
  }
}));

export const HeaderTextGroup = styled(Box)({});

export const PageTitle = styled(Typography)(({ theme }) => ({
  fontSize: "24px", 
  fontWeight: 700,
  letterSpacing: "-0.02em", 
  color: "var(--text-primary)", 
  [theme.breakpoints.up("sm")]: {
    fontSize: "30px",
  }
}));

export const PageSubtitle = styled(Typography)(() => ({
  color: "var(--text-secondary)", // text-on-surface-variant
  fontSize: "16px",
  marginTop: "4px",
}));

export const QuickAddButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#003d9b", // primary
  color: "#ffffff",
  padding: "12px 24px", // px-6 py-3
  borderRadius: "12px", // rounded-xl
  fontWeight: 600,
  fontSize: "14px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  textTransform: "none",
  width: "100%",
  boxShadow: "0 20px 25px -5px rgba(0, 61, 155, 0.2), 0 10px 10px -5px rgba(0, 61, 155, 0.1)", // shadow-xl shadow-primary/20
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    backgroundColor: "#002a6b",
    transform: "translateY(-4px)",
    boxShadow: "0 25px 30px -5px rgba(0, 61, 155, 0.25), 0 15px 15px -5px rgba(0, 61, 155, 0.15)",
  },
  "&:active": {
    transform: "scale(0.98)",
  },
  [theme.breakpoints.up("sm")]: {
    width: "auto",
  }
}));

// Bento Grid
export const BentoGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(12, 1fr)",
  gap: "32px", // gap-8
  marginBottom: "40px", // mb-10
  width: "100%",
  minWidth: 0,
  [theme.breakpoints.down("lg")]: {
    display: "flex",
    flexDirection: "column",
  }
}));

export const ChartCard = styled(Box)(({ theme }) => ({
  gridColumn: "span 12",
  background: "var(--glass-card)", // glass-card
  backdropFilter: "blur(12px)",
  border: "1px solid var(--border-variant-soft)", // border-outline-variant/30
  borderRadius: "16px", // rounded-xxl
  padding: "20px", 
  display: "flex",
  flexDirection: "column",
  minHeight: "480px",
  overflowX: "auto",
  [theme.breakpoints.up("sm")]: {
    padding: "32px",
  },
  [theme.breakpoints.up("lg")]: {
    gridColumn: "span 8",
  }
}));

export const ActivityCard = styled(Box)(({ theme }) => ({
  gridColumn: "span 12",
  background: "var(--glass-card)", // glass-card
  backdropFilter: "blur(12px)",
  border: "1px solid var(--border-variant-soft)",
  borderRadius: "16px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  [theme.breakpoints.up("sm")]: {
    padding: "32px",
  },
  [theme.breakpoints.up("lg")]: {
    gridColumn: "span 4",
  }
}));

export const SectionTitle = styled(Typography)(() => ({
  fontSize: "20px", // text-xl
  fontWeight: 700,
  letterSpacing: "-0.02em",
  color: "var(--text-primary)", // text-on-surface
}));

export const SectionSubtitle = styled(Typography)(() => ({
  fontSize: "14px",
  color: "var(--text-secondary)", // text-on-surface-variant/80
}));
