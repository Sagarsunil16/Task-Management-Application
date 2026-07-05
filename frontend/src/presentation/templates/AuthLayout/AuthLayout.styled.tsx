import { Box, Card, styled } from "@mui/material";

export const StyledAuthContainer = styled(Box)(() => ({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "row", // Split pane layout
  width: "100vw",
  overflow: "hidden",
}));

export const StyledFormSide = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
  padding: "80px 24px",
  position: "relative",
  zIndex: 1,
}));

export const StyledVisualSide = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "none", // Hidden on mobile
  backgroundColor: theme.palette.mode === "light" ? "#272729" : "#1a1a1c", // Dark tile surface
  color: "#ffffff",
  [theme.breakpoints.up("md")]: {
    display: "flex", // Visible on tablet/desktop
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  position: "relative",
}));

export const StyledAuthCard = styled(Card)(() => ({
  width: "100%",
  maxWidth: "400px",
  backgroundColor: "transparent",
  boxShadow: "none",
  border: "none",
}));
