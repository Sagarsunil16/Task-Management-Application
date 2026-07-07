import { Box, styled, ButtonBase } from "@mui/material";

export const SidebarContainer = styled(Box)(({ theme }) => ({
  width: "288px",
  height: "100%",
  backgroundColor: "var(--bg-surface-low)", // bg-surface-container-low
  borderRight: "1px solid var(--border-variant)", // border-outline-variant
  display: "flex",
  flexDirection: "column",
  padding: "24px",
  boxSizing: "border-box", 
  zIndex: 50,
  [theme.breakpoints.up("md")]: {
    position: "fixed",
    height: "100vh",
    left: 0,
    top: 0,
  }
}));

export const LogoArea = styled(Box)({
  display: "flex",
  flexDirection: "column",
  marginBottom: "48px", // mb-12
  padding: "0 8px", // px-2
});

export const NavList = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "4px", // space-y-1
  flex: 1,
});

export const NavItem = styled(ButtonBase)<{ active?: boolean }>(({ active }) => ({
  borderRadius: "12px", // rounded-xl
  padding: "12px 16px", // px-4 py-3
  minHeight: "unset", // override MUI default
  display: "flex",
  justifyContent: "flex-start",
  width: "100%",
  fontFamily: "inherit",
  alignItems: "center",
  gap: "16px",
  color: active ? "#ffffff" : "var(--text-secondary)", // text-on-primary : text-on-surface-variant
  backgroundColor: active ? "#003d9b" : "transparent", // bg-primary : transparent
  fontWeight: 500,
  boxShadow: active ? "0 10px 15px -3px rgba(0, 61, 155, 0.2), 0 4px 6px -2px rgba(0, 61, 155, 0.1)" : "none", // shadow-lg shadow-primary/20
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: active ? "#003d9b" : "var(--hover-bg)", // hover:bg-surface-container-high
  },
  "& .MuiSvgIcon-root": {
    fontSize: "22px",
    color: "inherit",
    transition: "color 0.2s ease",
  },
}));

export const BottomActions = styled(Box)(() => ({
  marginTop: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "4px", // space-y-1
  paddingTop: "24px", // pt-6
  borderTop: "1px solid var(--border-variant)", // border-outline-variant
}));

export const CreateTaskButton = styled("button")(() => ({
  width: "100%",
  backgroundColor: "#0052cc", // bg-primary-container
  color: "#ffffff", // text-on-primary-fixed-variant (close approx)
  padding: "12px", // py-3
  borderRadius: "12px", // rounded-xl
  fontWeight: 600,
  fontSize: "14px", // text-sm
  marginBottom: "24px", // mb-6
  border: "none",
  cursor: "pointer",
  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  transition: "all 0.2s ease",
  "&:active": {
    transform: "scale(0.95)",
  },
}));

export const ActionItem = styled(ButtonBase)(() => ({
  borderRadius: "12px",
  padding: "8px 16px", // px-4 py-2
  minHeight: "unset", // override MUI default
  display: "flex",
  justifyContent: "flex-start",
  width: "100%",
  fontFamily: "inherit",
  alignItems: "center",
  gap: "16px",
  color: "var(--text-secondary)", // text-on-surface-variant
  fontWeight: 500,
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: "var(--hover-bg)", // hover:bg-surface-container-high
  },
  "& .MuiSvgIcon-root": {
    fontSize: "20px",
  }
}));
