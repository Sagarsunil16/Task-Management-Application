import React from "react";
import type { SidebarProps } from "./SidebarProps";
import { SidebarContainer, LogoArea, NavList, NavItem, BottomActions } from "./Sidebar.styled";
import { Typography, Box, IconButton } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useGetTheme } from "@/presentation/theme/ThemeContext";

// Icons
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import FormatListBulletedOutlinedIcon from "@mui/icons-material/FormatListBulletedOutlined";
import ViewKanbanOutlinedIcon from "@mui/icons-material/ViewKanbanOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

export const Sidebar: React.FC<SidebarProps> = ({ onMobileClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { handleLogout, user } = useAuth();
  const { mode, toggleTheme } = useGetTheme();

  const handleNavigation = (path: string) => {
    navigate(path);
    if (onMobileClose) {
      onMobileClose();
    }
  };

  return (
    <SidebarContainer>
      <LogoArea>
        <TaskAltIcon sx={{ color: "primary.main", fontSize: 32 }} />
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: "-0.5px" }}>
          TaskFlow
        </Typography>
      </LogoArea>

      <NavList>
        <NavItem active={location.pathname === "/dashboard"} onClick={() => handleNavigation("/dashboard")}>
          <DashboardOutlinedIcon />
          <Typography>Dashboard</Typography>
        </NavItem>
        
        <NavItem active={location.pathname === "/tasks"} onClick={() => handleNavigation("/tasks")}>
          <FormatListBulletedOutlinedIcon />
          <Typography>All Tasks</Typography>
        </NavItem>
        
        <NavItem active={location.pathname === "/kanban"} onClick={() => handleNavigation("/kanban")}>
          <ViewKanbanOutlinedIcon />
          <Typography>Kanban Board</Typography>
        </NavItem>
      </NavList>

      <BottomActions>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2 }}>
          <Typography variant="body2" color="text.secondary">
            {mode === "dark" ? "Dark Mode" : "Light Mode"}
          </Typography>
          <IconButton aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`} onClick={toggleTheme} size="small">
            {mode === "dark" ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
          </IconButton>
        </Box>
        
        <Box sx={{ px: 2, display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography variant="caption" color="text.disabled">
            Logged in as
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 500 }} noWrap title={user?.email}>
            {user?.email}
          </Typography>
        </Box>

        <NavItem onClick={handleLogout} sx={{ color: "error.main", "&:hover": { color: "error.dark" } }}>
          <LogoutOutlinedIcon sx={{ color: "error.main" }} />
          <Typography>Logout</Typography>
        </NavItem>
      </BottomActions>
    </SidebarContainer>
  );
};
