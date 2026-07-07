import React, { useState, KeyboardEvent, useEffect, useRef } from "react";
import type { AppLayoutProps } from "./AppLayoutProps";
import { 
  LayoutContainer, 
  MainContent, 
  TopBar, 
  ContentArea, 
  MobileMenuButton,
  SearchInputContainer,
  SearchInputBase,
  SearchIconWrapper,
  TopBarNavTabs,
  TopBarTab,
  UserActionsGroup,
  NotificationButton,
  NotificationBadge,
  ProfileGroup,
  ProfileAvatar
} from "./AppLayout.styled";
import { Sidebar } from "../../components/organisms/Sidebar/Sidebar";
import { Drawer, useTheme, useMediaQuery, Typography, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { IconButton } from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useSocket } from "@/hooks/useSocket";
import { useSelector } from "react-redux";
import { useGetTheme } from "@/presentation/theme/ThemeContext";
import type { RootState } from "@/application/store";

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  const initialMount = useRef(true);
  const { mode, toggleTheme } = useGetTheme();
  const isTasksPage = location.pathname === "/tasks";
  
  // Initialize socket connection on app mount (inside protected layout)
  useSocket();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  useEffect(() => {
    if (!isTasksPage) {
      return;
    }

    const params = new URLSearchParams(location.search);
    const search = params.get("search") || "";
    setSearchQuery(search);
  }, [isTasksPage, location.search]);

  useEffect(() => {
    if (initialMount.current) {
      initialMount.current = false;
      return;
    }

    if (!isTasksPage) {
      return;
    }

    const handler = setTimeout(() => {
      if (searchQuery.trim()) {
        navigate(`/tasks?search=${encodeURIComponent(searchQuery.trim())}`);
      } else {
        navigate(`/tasks`);
      }
    }, 400);

    return () => clearTimeout(handler);
  }, [searchQuery, navigate, isTasksPage]);

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      // Debounce will handle the navigation naturally, but we can force it here
      if (searchQuery.trim()) {
        navigate(`/tasks?search=${encodeURIComponent(searchQuery.trim())}`);
      } else {
        navigate(`/tasks`);
      }
    }
  };

  return (
    <LayoutContainer>
      {/* Desktop Sidebar */}
      {isDesktop && <Sidebar />}

      {/* Mobile Sidebar (Drawer) */}
      {!isDesktop && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: 288 },
          }}
        >
          <Sidebar onMobileClose={() => setMobileOpen(false)} />
        </Drawer>
      )}

      <MainContent>
        {/* TopNavBar */}
        <TopBar>
          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 3 }, flex: 1 }}>
            <MobileMenuButton aria-label="Open navigation menu" onClick={handleDrawerToggle}>
              <MenuIcon />
            </MobileMenuButton>
            
            <SearchInputContainer>
              <SearchIconWrapper>
                <SearchIcon sx={{ fontSize: 20 }} />
              </SearchIconWrapper>
              <SearchInputBase 
                placeholder="Search tasks, teams, or projects..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </SearchInputContainer>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
            <TopBarNavTabs>
              <TopBarTab active>Overview</TopBarTab>
            </TopBarNavTabs>

            <UserActionsGroup>
              <IconButton onClick={toggleTheme} sx={{ color: "var(--text-secondary)", mr: { xs: 0, sm: 1 } }}>
                {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
              </IconButton>
              
              <NotificationButton>
                <NotificationsNoneIcon />
                <NotificationBadge />
              </NotificationButton>

              <ProfileGroup 
                onClick={() => navigate('/settings')} 
                sx={{ cursor: 'pointer', '&:hover': { opacity: 0.8 } }}
              >
                <Box sx={{ textAlign: "right", display: { xs: "none", sm: "block" } }}>
                  <Typography sx={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
                    {user?.name || "Director"}
                  </Typography>
                  <Typography sx={{ fontSize: "10px", fontWeight: 700, color: "var(--text-outline)", textTransform: "uppercase", letterSpacing: "-0.05em" }}>
                    Workspace Member
                  </Typography>
                </Box>
                <ProfileAvatar className="profile-avatar">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </ProfileAvatar>
              </ProfileGroup>
            </UserActionsGroup>
          </Box>
        </TopBar>

        <ContentArea>
          {children || <Outlet />}
        </ContentArea>
      </MainContent>
    </LayoutContainer>
  );
};
