import { Box, styled, IconButton } from "@mui/material";

export const LayoutContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  height: "100vh",
  width: "100vw",
  overflow: "hidden",
  backgroundColor: theme.palette.background.default,
}));

export const MainContent = styled(Box)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
});

export const TopBar = styled(Box)(({ theme }) => ({
  height: "70px",
  borderBottom: `1px solid ${theme.palette.divider}`,
  display: "flex",
  alignItems: "center",
  padding: "0 24px",
  backgroundColor: theme.palette.background.paper,
  [theme.breakpoints.up("md")]: {
    display: "none", // Hide topbar on desktop, sidebar is always visible
  },
}));

export const ContentArea = styled(Box)({
  flex: 1,
  overflowY: "auto",
  padding: "32px",
  display: "flex",
  flexDirection: "column",
});

export const MobileMenuButton = styled(IconButton)(({ theme }) => ({
  marginRight: "16px",
  color: theme.palette.text.primary,
}));
