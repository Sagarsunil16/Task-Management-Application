import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import Dataset from "@mui/icons-material/Dataset";
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { useGetTheme } from "@/presentation/theme/ThemeContext";
import {
  StyledAuthContainer,
  StyledAuthCard,
  StyledFormSide,
  StyledVisualSide,
  GlassCard,
  AbstractShape1,
  AbstractShape2,
} from "./AuthLayout.styled";
import type { AuthLayoutProps } from "./AuthLayoutProps";

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  const { mode, toggleTheme } = useGetTheme();

  return (
    <StyledAuthContainer>
      {/* LEFT SIDE: Visual Anchor */}
      <StyledVisualSide>
        <Box sx={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "512px", color: "#ffffff" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 6 }}>
            <Dataset sx={{ fontSize: 40, color: "#dae2ff" }} />
            <Typography variant="h3" sx={{ color: "#dae2ff", fontWeight: 700, letterSpacing: "-0.02em" }}>
              TaskFlow
            </Typography>
          </Box>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 3, lineHeight: 1.2, letterSpacing: "-0.02em" }}>
            Empower your productivity
          </Typography>
          <Typography variant="body1" sx={{ fontSize: "18px", opacity: 0.8, mb: 6 }}>
            Join the world's most sophisticated enterprise teams in managing high-velocity workflows with precision and elegance.
          </Typography>

          {/* Floating Glass Card */}
          <GlassCard>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
              <Box sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: "2px solid #ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#dae2ff",
                color: "#003d9b",
                fontWeight: 700,
              }}>
                MO
              </Box>
              <Box>
                <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Global Operations
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "var(--text-primary)" }}>
                  "Precision at scale."
                </Typography>
              </Box>
            </Box>
            <Typography sx={{ color: "var(--text-secondary)", fontStyle: "italic", lineHeight: 1.5 }}>
              "TaskFlow transformed how our executive team tracks milestones. The clarity is unparalleled."
            </Typography>
          </GlassCard>
        </Box>

        {/* Abstract Background Shapes */}
        <AbstractShape1 />
        <AbstractShape2 />
      </StyledVisualSide>

      {/* RIGHT SIDE: Form Container */}
      <StyledFormSide>
        <Box sx={{ position: "absolute", top: 24, right: 24, zIndex: 10 }}>
          <IconButton onClick={toggleTheme} sx={{ color: "var(--text-secondary)", backgroundColor: "var(--bg-paper)", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", '&:hover': { backgroundColor: "var(--bg-surface-low)" } }}>
            {mode === 'dark' ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
          </IconButton>
        </Box>
        <StyledAuthCard>
          {/* Mobile Logo */}
          <Box sx={{ display: { xs: "flex", lg: "none" }, alignItems: "center", gap: 1, justifyContent: "center", mb: 6 }}>
            <Dataset sx={{ fontSize: 32, color: "var(--text-primary)" }} />
            <Typography variant="h4" sx={{ color: "var(--text-primary)", fontWeight: 700, letterSpacing: "-0.02em" }}>
              TaskFlow
            </Typography>
          </Box>
          
          <Box sx={{ textAlign: { xs: "center", lg: "left" }, mb: 5 }}>
            <Typography variant="h4" sx={{ color: "var(--text-primary)", fontWeight: 700, mb: 1, letterSpacing: "-0.02em" }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography sx={{ color: "var(--text-secondary)", fontSize: "16px" }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {children}
        </StyledAuthCard>
      </StyledFormSide>
    </StyledAuthContainer>
  );
};
