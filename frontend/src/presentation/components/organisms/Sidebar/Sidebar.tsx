import React from "react";
import type { SidebarProps } from "./SidebarProps";
import { 
  SidebarContainer, 
  LogoArea, 
  NavList, 
  NavItem, 
  BottomActions,
  CreateTaskButton,
  ActionItem
} from "./Sidebar.styled";
import { Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

// Icons
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import FormatListBulletedOutlinedIcon from "@mui/icons-material/FormatListBulletedOutlined";
import ViewKanbanOutlinedIcon from "@mui/icons-material/ViewKanbanOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";

export const Sidebar: React.FC<SidebarProps> = ({ onMobileClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { handleLogout } = useAuth();

  const handleNavigation = (path: string) => {
    navigate(path);
    if (onMobileClose) {
      onMobileClose();
    }
  };

  return (
    <SidebarContainer>
      <LogoArea>
        <Typography variant="h5" sx={{ fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.5px" }}>
          TaskFlow
        </Typography>
        <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "var(--text-outline)", textTransform: "uppercase", letterSpacing: "0.1em", mt: 0.5 }}>
          Executive Account
        </Typography>
      </LogoArea>

      <NavList>
        <NavItem active={location.pathname === "/dashboard"} onClick={() => handleNavigation("/dashboard")}>
          <DashboardOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Dashboard</Typography>
        </NavItem>
        
        <NavItem active={location.pathname === "/tasks"} onClick={() => handleNavigation("/tasks")}>
          <FormatListBulletedOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Tasks</Typography>
        </NavItem>
        
        <NavItem active={location.pathname === "/kanban"} onClick={() => handleNavigation("/kanban")}>
          <ViewKanbanOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Kanban</Typography>
        </NavItem>

        <NavItem active={false} sx={{ opacity: 0.5, cursor: "not-allowed", "&:hover": { bgcolor: "transparent" } }}>
          <AnalyticsOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Analytics (Soon)</Typography>
        </NavItem>

        <NavItem active={false} sx={{ opacity: 0.5, cursor: "not-allowed", "&:hover": { bgcolor: "transparent" } }}>
          <CalendarTodayOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Calendar (Soon)</Typography>
        </NavItem>
        
        <NavItem active={false} sx={{ opacity: 0.5, cursor: "not-allowed", "&:hover": { bgcolor: "transparent" } }}>
          <GroupsOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Team (Soon)</Typography>
        </NavItem>

        <NavItem active={location.pathname === "/settings"} onClick={() => handleNavigation("/settings")}>
          <SettingsOutlinedIcon />
          <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>Settings</Typography>
        </NavItem>
      </NavList>

      <BottomActions>
        <CreateTaskButton onClick={() => handleNavigation("/tasks")}>
          Manage Tasks
        </CreateTaskButton>

        <ActionItem 
          onClick={async () => {
            await handleLogout();
            navigate("/login");
          }}
          sx={{ color: '#d32f2f', '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.05)', color: '#b71c1c' } }}
        >
          <LogoutOutlinedIcon />
          <Typography sx={{ fontSize: "12px", fontWeight: 500 }}>Logout</Typography>
        </ActionItem>
      </BottomActions>
    </SidebarContainer>
  );
};
