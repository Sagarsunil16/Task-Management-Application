import { Box, styled } from "@mui/material";

export const PageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  height: "100%", // Take full height
  width: "100%",
  minWidth: 0,
});

export const PageHeader = styled("header")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  height: "64px", // h-16
  position: "sticky",
  top: 0,
  zIndex: 40,
  backgroundColor: "var(--glass-bg)", // bg-surface/80
  backdropFilter: "blur(12px)", // backdrop-blur-md
  marginBottom: "32px", // mb-8
});

export const PageTitle = styled("h1")({
  fontSize: "24px", // text-2xl
  fontWeight: 800, // font-extrabold
  color: "var(--text-primary)", // text-on-surface
  letterSpacing: "-0.02em", // tracking-tight
  margin: 0,
});

export const FloatingActionButton = styled("button")({
  position: "fixed",
  bottom: "32px", // bottom-8
  right: "32px", // right-8
  width: "56px", // w-14
  height: "56px", // h-14
  backgroundColor: "#003d9b", // bg-primary
  color: "#ffffff", // text-on-primary
  borderRadius: "16px", // rounded-2xl
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)", // shadow-2xl
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  border: "none",
  zIndex: 50,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    transform: "scale(1.1)",
    "& .fab-icon": {
      transform: "rotate(90deg)",
    },
    "& .fab-tooltip": {
      opacity: 1,
      transform: "translateX(0)",
    }
  },
  "&:active": {
    transform: "scale(0.95)",
  }
});

export const FabTooltip = styled(Box)({
  position: "absolute",
  right: "100%",
  marginRight: "16px", // mr-4
  padding: "8px 16px", // py-2 px-4
  backgroundColor: "#1d3054", // bg-inverse-surface
  color: "#edf0ff", // text-on-inverse-surface
  borderRadius: "8px", // rounded-lg
  fontSize: "14px", // text-sm
  fontWeight: 700, // font-bold
  opacity: 0,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  whiteSpace: "nowrap",
  pointerEvents: "none",
  transform: "translateX(8px)", // translate-x-2
});
