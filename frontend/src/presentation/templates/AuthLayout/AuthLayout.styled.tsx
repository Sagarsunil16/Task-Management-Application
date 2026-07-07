import { Box, styled } from "@mui/material";

export const StyledAuthContainer = styled(Box)(() => ({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "row",
  width: "100%",
  overflow: "hidden",
  backgroundColor: "var(--bg-default)", // bg-surface
}));

// LEFT SIDE (Visual Anchor)
export const StyledVisualSide = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "none", // Hidden on mobile
  position: "relative",
  overflow: "hidden",
  backgroundColor: "#0052cc", // bg-primary-container
  alignItems: "center",
  justifyContent: "center",
  padding: "96px", // p-24
  [theme.breakpoints.up("lg")]: {
    display: "flex", // Visible on lg
  },
}));

// Floating Glass Card
export const GlassCard = styled(Box)(() => ({
  background: "var(--glass-card)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid var(--glass-border)",
  borderRadius: "16px", // rounded-2xl
  padding: "32px", // p-8
  boxShadow: "0 2px 4px rgba(0,0,0,0.05), 0 12px 24px rgba(0,82,204,0.08), 0 24px 48px rgba(0,0,0,0.05)",
  color: "var(--text-primary)", // text-on-surface
}));

// RIGHT SIDE (Form Container)
export const StyledFormSide = styled(Box)(({ theme }) => ({
  flex: 1,
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "var(--bg-default)", // bg-surface
  padding: "48px 24px", // py-12 px-6
  width: "100%",
  [theme.breakpoints.up("lg")]: {
    width: "50%",
  },
}));

// Form Wrapper max-width
export const StyledAuthCard = styled(Box)(() => ({
  width: "100%",
  maxWidth: "448px", // max-w-md
}));

export const AbstractShape1 = styled(Box)(() => ({
  position: "absolute",
  bottom: "-96px",
  left: "-96px",
  width: "384px",
  height: "384px",
  backgroundColor: "#003d9b", // bg-primary
  opacity: 0.2,
  borderRadius: "50%",
  filter: "blur(64px)", // blur-3xl
}));

export const AbstractShape2 = styled(Box)(() => ({
  position: "absolute",
  top: "-96px",
  right: "-96px",
  width: "256px",
  height: "256px",
  backgroundColor: "#a33500", // bg-tertiary-container
  opacity: 0.1,
  borderRadius: "50%",
  filter: "blur(64px)", // blur-3xl
}));
