import React from "react";
import { Box, Typography, IconButton, Card } from "@mui/material";
import { useGetTheme } from "@/presentation/theme/ThemeContext";
import { Sun, Moon } from "lucide-react";
import {
  StyledAuthContainer,
  StyledAuthCard,
  StyledFormSide,
  StyledVisualSide,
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
      {/* LEFT SIDE: Form */}
      <StyledFormSide>
        <Box sx={{ position: "absolute", top: 24, left: 24 }}>
          <IconButton onClick={toggleTheme} color="inherit">
            {mode === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </IconButton>
        </Box>
        <StyledAuthCard>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" color="text.primary" gutterBottom>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body1" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          {children}
        </StyledAuthCard>
      </StyledFormSide>

      {/* RIGHT SIDE: Visual/Feature */}
      <StyledVisualSide>
        <Box sx={{ maxWidth: 400, textAlign: "left" }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 600, mb: 2, letterSpacing: 0 }}
          >
            Your data, your rules.
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#cccccc", mb: 6, lineHeight: 1.5 }}
          >
            Experience the power of uninterrupted workflow. Our minimalist design language removes distractions, letting you focus entirely on your tasks and productivity.
          </Typography>
          
          {/* Floating Apple-style utility card */}
          <Card
            sx={{
              backgroundColor: "#1d1d1f",
              border: "1px solid #333333",
              borderRadius: "18px",
              padding: "24px",
              boxShadow: "rgba(0, 0, 0, 0.22) 3px 5px 30px", // The one allowed product shadow
            }}
          >
            <Typography variant="caption" sx={{ color: "#7a7a7a", fontWeight: 600 }}>
              WORKSPACE
            </Typography>
            <Typography variant="h5" sx={{ mt: 1, mb: 1, color: "#ffffff" }}>
              Focus on what matters.
            </Typography>
            <Typography variant="body2" sx={{ color: "#cccccc" }}>
              Join thousands of teams shipping faster with Mayfair Tasks.
            </Typography>
          </Card>
        </Box>
      </StyledVisualSide>
    </StyledAuthContainer>
  );
};
