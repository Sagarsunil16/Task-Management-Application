import React, { useState } from "react";
import type { AppLayoutProps } from "./AppLayoutProps";
import { LayoutContainer, MainContent, TopBar, ContentArea, MobileMenuButton } from "./AppLayout.styled";
import { Sidebar } from "../../components/organisms/Sidebar/Sidebar";
import { Drawer, useTheme, useMediaQuery, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Outlet, useLocation } from "react-router-dom";
import { useSocket } from "@/hooks/useSocket";

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const location = useLocation();
  
  // Initialize socket connection on app mount (inside protected layout)
  useSocket();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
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
          ModalProps={{ keepMounted: true }} // Better open performance on mobile.
          sx={{
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: 260 },
          }}
        >
          <Sidebar onMobileClose={() => setMobileOpen(false)} />
        </Drawer>
      )}

      <MainContent>
        {/* Mobile Topbar */}
        <TopBar>
          <MobileMenuButton onClick={handleDrawerToggle}>
            <MenuIcon />
          </MobileMenuButton>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            TaskFlow
          </Typography>
        </TopBar>

        <ContentArea>
          {children || <Outlet />}
        </ContentArea>
      </MainContent>
    </LayoutContainer>
  );
};
