import { Box, styled, Button } from "@mui/material";

export const PageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  width: "100%",
  minWidth: 0,
});

export const PageHeader = styled("header")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  height: "64px",
  position: "sticky",
  top: 0,
  zIndex: 40,
  backgroundColor: "var(--glass-bg)", // bg-surface/80
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid var(--border-variant)",
  padding: "0 24px",
  marginBottom: "32px",
});

export const PageTitle = styled("h1")({
  fontSize: "24px",
  fontWeight: 800,
  color: "var(--text-primary)",
  letterSpacing: "-0.02em",
  margin: 0,
});

export const SettingsSection = styled(Box)({
  backgroundColor: "var(--bg-paper)",
  borderRadius: "16px",
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
  border: "1px solid var(--border-variant)",
  padding: "24px",
  marginBottom: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "24px",
});

export const SettingsForm = styled("form")({
  backgroundColor: "var(--bg-paper)",
  borderRadius: "16px",
  border: "1px solid var(--border-variant)",
  padding: "24px",
  marginBottom: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "24px",
});

export const SectionTitle = styled("h2")({
  fontSize: "18px",
  fontWeight: 700,
  color: "var(--text-primary)",
  margin: 0,
  paddingBottom: "16px",
  borderBottom: "1px solid var(--border-variant-soft)",
});

export const FormGroup = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
});

export const Label = styled("label")({
  fontSize: "14px",
  fontWeight: 600,
  color: "var(--text-secondary)",
});

export const InputField = styled("input")<{ hasError?: boolean }>(({ hasError }) => ({
  width: "100%",
  padding: "12px 16px",
  borderRadius: "8px",
  border: `1px solid ${hasError ? "#ba1a1a" : "var(--border-variant)"}`,
  backgroundColor: "var(--bg-default)",
  fontSize: "14px",
  color: "var(--text-primary)",
  transition: "all 0.2s ease",
  "&:focus": {
    outline: "none",
    borderColor: hasError ? "#ba1a1a" : "#003d9b",
    boxShadow: `0 0 0 3px ${hasError ? "rgba(186, 26, 26, 0.15)" : "rgba(0, 61, 155, 0.15)"}`,
  }
}));

export const ErrorText = styled("span")({
  color: "#ba1a1a",
  fontSize: "12px",
  marginTop: "4px",
});

export const PrimaryButton = styled(Button)({
  backgroundColor: "#003d9b",
  color: "#ffffff",
  padding: "10px 24px",
  borderRadius: "8px",
  textTransform: "none",
  fontWeight: 600,
  fontSize: "14px",
  boxShadow: "0 4px 6px -1px rgba(0, 61, 155, 0.2)",
  "&:hover": {
    backgroundColor: "#002a6b",
  }
});
