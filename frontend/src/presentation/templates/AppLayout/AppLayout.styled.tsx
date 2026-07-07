import { Box, styled, IconButton } from "@mui/material";

export const LayoutContainer = styled(Box)(() => ({
  display: "flex",
  minHeight: "100vh",
  width: "100%",
  backgroundColor: "var(--bg-default)", // bg-surface
}));

export const MainContent = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  minWidth: 0,
  [theme.breakpoints.up("md")]: {
    marginLeft: "288px", // ml-72
  },
}));

export const TopBar = styled(Box)(({ theme }) => ({
  height: "80px", // h-20
  position: "sticky",
  top: 0,
  zIndex: 1100, // z-40 (below sidebar's 1200)
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 16px", // px-4 on mobile
  backgroundColor: "var(--glass-bg)", // bg-surface/80
  backdropFilter: "blur(12px)", // backdrop-blur-md
  borderBottom: "1px solid var(--border-variant)", // border-outline-variant/50
  [theme.breakpoints.up("sm")]: {
    padding: "0 32px", // px-8
  }
}));

export const SearchInputContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  maxWidth: "512px", // max-w-lg
  display: "none",
  alignItems: "center",
  [theme.breakpoints.up("sm")]: {
    display: "flex",
  }
}));

export const SearchInputBase = styled("input")(() => ({
  width: "100%",
  padding: "10px 24px 10px 48px", // py-2.5 pr-6 pl-12
  backgroundColor: "var(--bg-surface-low)", // bg-surface-container-low
  border: "none",
  borderRadius: "9999px", // rounded-full
  fontSize: "14px", // text-sm
  color: "var(--text-primary)", // text-on-surface
  outline: "none",
  transition: "all 0.2s ease",
  "&::placeholder": {
    color: "var(--text-outline)", // placeholder:text-outline/60
  },
  "&:focus": {
    boxShadow: "0 0 0 2px rgba(0, 61, 155, 0.2)", // focus:ring-primary/20
  }
}));

export const SearchIconWrapper = styled(Box)(() => ({
  position: "absolute",
  left: "16px", // left-4
  display: "flex",
  alignItems: "center",
  color: "var(--text-outline)", // text-outline
  pointerEvents: "none",
}));

export const TopBarNavTabs = styled(Box)(({ theme }) => ({
  display: "none",
  alignItems: "center",
  gap: "24px", // gap-6
  fontSize: "14px", // text-sm
  fontWeight: 500,
  [theme.breakpoints.up("lg")]: {
    display: "flex",
  },
}));

export const TopBarTab = styled(Box)<{ active?: boolean }>(({ active }) => ({
  color: active ? "#003d9b" : "var(--text-secondary)", // text-primary : text-on-surface-variant
  borderBottom: active ? "2px solid #003d9b" : "2px solid transparent",
  paddingBottom: "4px", // pb-1
  cursor: "pointer",
  transition: "color 0.2s ease",
  "&:hover": {
    color: "#003d9b", // hover:text-primary
  }
}));

export const UserActionsGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "12px", // gap-3
  paddingLeft: "0px",
  borderLeft: "none",
  [theme.breakpoints.up("sm")]: {
    paddingLeft: "32px", // pl-8
    borderLeft: "1px solid var(--border-variant)", // border-outline-variant
  }
}));

export const NotificationButton = styled(IconButton)(() => ({
  position: "relative",
  color: "var(--text-secondary)", // text-on-surface-variant
  padding: "8px", // p-2
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: "var(--hover-bg)", // hover:bg-surface-container-high
  },
}));

export const NotificationBadge = styled(Box)(() => ({
  position: "absolute",
  top: "8px", // top-2
  right: "8px", // right-2
  width: "8px", // w-2
  height: "8px", // h-2
  backgroundColor: "#ba1a1a", // bg-error
  borderRadius: "50%",
}));

export const ProfileGroup = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "12px", // gap-3
  cursor: "pointer",
  "&:hover .profile-avatar": {
    boxShadow: "0 0 0 2px #003d9b", // group-hover:ring-primary
  }
}));

export const ProfileAvatar = styled(Box)(() => ({
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  backgroundColor: "#dae2ff",
  boxShadow: "0 0 0 2px rgba(0, 61, 155, 0.1)",
  overflow: "hidden",
  transition: "all 0.2s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#003d9b",
  fontWeight: 700,
  fontSize: "18px",
}));

export const ContentArea = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: "16px", // p-4 on mobile
  overflowY: "auto",
  minWidth: 0,
  [theme.breakpoints.up("sm")]: {
    padding: "32px", // p-8
  }
}));

export const MobileMenuButton = styled(IconButton)(({ theme }) => ({
  marginRight: "16px",
  color: "var(--text-primary)",
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));
