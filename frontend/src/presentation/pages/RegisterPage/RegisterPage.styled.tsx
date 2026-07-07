import { Box, Typography, Button, styled } from "@mui/material";
import { Link } from "react-router-dom";

export const FormBox = styled("form")(() => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "24px", // space-y-6
}));

export const InputGroup = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "8px", // space-y-2
}));

export const InputLabel = styled("label")(() => ({
  fontSize: "12px",
  fontWeight: 600,
  letterSpacing: "0.05em",
  color: "var(--text-secondary)", // text-on-surface-variant
  marginLeft: "4px", // ml-1
}));

export const InputWrapper = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  "&:focus-within": {
    "& .input-icon": {
      color: "#003d9b", // text-primary
    },
    "& .custom-input": {
      borderColor: "#003d9b",
      boxShadow: "0 0 0 2px rgba(0, 61, 155, 0.2)",
    },
    // shadow-premium logic from their script
    boxShadow: "0 2px 4px rgba(0,0,0,0.05), 0 12px 24px rgba(0,82,204,0.08), 0 24px 48px rgba(0,0,0,0.05)",
  },
  transition: "all 0.2s ease-in-out",
  borderRadius: "12px",
}));

export const IconContainer = styled(Box)(() => ({
  position: "absolute",
  left: 0,
  paddingLeft: "16px",
  display: "flex",
  alignItems: "center",
  pointerEvents: "none",
  color: "var(--text-outline)", // text-outline
  transition: "color 0.2s ease-in-out",
}));

export const ActionIconContainer = styled("button")(() => ({
  position: "absolute",
  right: 0,
  paddingRight: "16px",
  display: "flex",
  alignItems: "center",
  color: "var(--text-outline)", // text-outline
  cursor: "pointer",
  border: 0,
  background: "transparent",
  paddingTop: 0,
  paddingBottom: 0,
  "&:hover": {
    color: "#003d9b",
  },
}));

export const CustomInputBase = styled("input")(() => ({
  display: "block",
  width: "100%",
  padding: "14px 16px 14px 44px", // py-3.5 pr-4 pl-11 (adjust pl if right icon)
  backgroundColor: "var(--bg-paper)",
  border: "1px solid var(--border-variant)",
  borderRadius: "12px",
  fontSize: "16px",
  color: "var(--text-primary)",
  outline: "none",
  transition: "all 0.2s ease-in-out",
  "&::placeholder": {
    color: "var(--text-outline)", // text-outline/50
  },
  "&.has-error": {
    borderColor: "#ba1a1a", // error
  }
}));

export const SubmitButton = styled(Button)(() => ({
  width: "100%",
  backgroundColor: "#0052cc", // primary-container
  color: "#ffffff",
  fontWeight: 600,
  padding: "16px", // py-4
  borderRadius: "12px",
  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  textTransform: "none",
  fontSize: "16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  "&:hover": {
    backgroundColor: "#003d9b", // primary
  },
  "&:active": {
    transform: "scale(0.98)",
  },
  transition: "all 0.2s ease-in-out",
}));

export const GoogleButton = styled(Button)(() => ({
  width: "100%",
  backgroundColor: "var(--bg-paper)",
  color: "var(--text-primary)",
  fontWeight: 600,
  padding: "16px",
  borderRadius: "12px",
  border: "1px solid var(--border-variant)",
  textTransform: "none",
  fontSize: "16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  "&:hover": {
    backgroundColor: "var(--hover-bg)", // surface-container
  },
  "&:active": {
    transform: "scale(0.98)",
  },
  transition: "all 0.2s ease-in-out",
}));

export const DividerContainer = styled(Box)(() => ({
  position: "relative",
  margin: "40px 0",
}));

export const DividerLine = styled(Box)(() => ({
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  "&::before": {
    content: '""',
    width: "100%",
    borderTop: "1px solid var(--border-variant)",
  },
}));

export const DividerTextContainer = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
}));

export const DividerText = styled(Typography)(() => ({
  padding: "0 16px",
  backgroundColor: "var(--bg-default)",
  color: "var(--text-outline)",
  fontSize: "12px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  fontWeight: 600,
}));

export const FooterText = styled(Typography)(() => ({
  marginTop: "40px",
  textAlign: "center",
  fontSize: "16px",
  color: "var(--text-secondary)",
}));

export const StyledLink = styled(Link)(() => ({
  color: "var(--text-primary)",
  fontWeight: 700,
  textDecoration: "none",
  marginLeft: "4px",
  "&:hover": {
    textDecoration: "underline",
  },
}));
