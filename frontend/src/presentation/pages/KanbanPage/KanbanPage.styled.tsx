import { Box, styled } from "@mui/material";

export const PageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  height: "100%", // Take full height
  minHeight: "100vh",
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
  borderBottom: "1px solid var(--border-variant)", // border-outline-variant
  padding: "0 24px", // px-gutter
  marginBottom: "24px",
});

export const PageTitle = styled("h2")({
  fontSize: "24px", // text-h3
  fontWeight: 700, // font-bold
  color: "var(--text-primary)", // text-on-surface
  margin: 0,
});
