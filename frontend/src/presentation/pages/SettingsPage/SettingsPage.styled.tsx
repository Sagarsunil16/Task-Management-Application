import { Box, styled, Button } from "@mui/material";

export const PageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  width: "100%",
  minWidth: 0,
  overflow: "hidden",
});

export const PageHeader = styled("header")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  height: "64px",
  flexShrink: 0,
  backgroundColor: "var(--glass-bg)", // bg-surface/80
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid var(--border-variant)",
  padding: "0 24px",
});

export const SettingsLayout = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  overflow: "hidden",
  gap: "24px",
  padding: "24px",
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
    gap: "40px",
    padding: "32px 40px",
  },
}));

export const SettingsSidebar = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  gap: "8px",
  overflowX: "auto",
  paddingBottom: "8px", // for scrollbar
  flexShrink: 0,
  [theme.breakpoints.up("md")]: {
    flexDirection: "column",
    width: "240px",
    overflowX: "visible",
    paddingBottom: 0,
  },
  "&::-webkit-scrollbar": {
    display: "none",
  },
  msOverflowStyle: "none",
  scrollbarWidth: "none",
}));

export const SettingsNavButton = styled("button")<{ active?: boolean }>(({ active }) => ({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px 16px",
  borderRadius: "12px",
  border: "none",
  backgroundColor: active ? "rgba(0, 61, 155, 0.08)" : "transparent",
  color: active ? "#003d9b" : "var(--text-secondary)",
  fontWeight: active ? 700 : 600,
  fontSize: "14px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  whiteSpace: "nowrap",
  fontFamily: "'Inter', sans-serif",
  "&:hover": {
    backgroundColor: active ? "rgba(0, 61, 155, 0.12)" : "var(--hover-bg)",
    color: active ? "#003d9b" : "var(--text-primary)",
  },
  "& svg": {
    fontSize: "20px",
    opacity: active ? 1 : 0.7,
  }
}));

export const SettingsContentArea = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflowY: "auto",
  backgroundColor: "var(--bg-paper)",
  borderRadius: "16px",
  border: "1px solid var(--border-variant)",
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
  padding: "24px",
  [theme.breakpoints.up("md")]: {
    padding: "40px",
  },
}));

export const PageTitle = styled("h1")({
  fontSize: "24px",
  fontWeight: 800,
  color: "var(--text-primary)",
  letterSpacing: "-0.02em",
  margin: 0,
});

export const SettingsSection = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "24px",
});

export const SettingsForm = styled("form")({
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
