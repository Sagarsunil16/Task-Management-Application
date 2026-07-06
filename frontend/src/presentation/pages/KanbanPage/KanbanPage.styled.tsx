import { Box, Typography, styled } from "@mui/material";

export const PageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  height: "100%", // Take full height
});

export const PageHeader = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "16px",
  marginBottom: "32px",
});

export const PageTitle = styled(Typography)(({ theme }) => ({
  fontSize: "28px",
  fontWeight: 700,
  letterSpacing: "-0.5px",
  color: theme.palette.text.primary,
}));

export const HeaderActions = styled(Box)({
  display: "flex",
  gap: "16px",
});
