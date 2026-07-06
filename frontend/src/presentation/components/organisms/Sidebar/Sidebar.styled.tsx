import { Box, styled, ListItemButton } from "@mui/material";

export const SidebarContainer = styled(Box)(({ theme }) => ({
  width: "260px",
  height: "100%",
  backgroundColor: theme.palette.background.paper,
  borderRight: `1px solid ${theme.palette.divider}`,
  display: "flex",
  flexDirection: "column",
  padding: "24px 16px",
}));

export const LogoArea = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "40px",
  padding: "0 8px",
});

export const NavList = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  flex: 1,
});

export const NavItem = styled(ListItemButton)<{ active?: boolean }>(({ theme, active }) => ({
  borderRadius: "12px",
  padding: "10px 16px",
  display: "flex",
  alignItems: "center",
  gap: "16px",
  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
  backgroundColor: active ? theme.palette.primary.main + "1A" : "transparent",
  fontWeight: active ? 600 : 500,
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: active ? theme.palette.primary.main + "26" : theme.palette.action.hover,
    color: active ? theme.palette.primary.main : theme.palette.text.primary,
  },
  "& .MuiSvgIcon-root": {
    fontSize: "22px",
    color: active ? theme.palette.primary.main : theme.palette.text.secondary,
    transition: "color 0.2s ease",
  },
  "&:hover .MuiSvgIcon-root": {
    color: active ? theme.palette.primary.main : theme.palette.text.primary,
  },
}));

export const BottomActions = styled(Box)(({ theme }) => ({
  marginTop: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  paddingTop: "24px",
  borderTop: `1px solid ${theme.palette.divider}`,
}));
