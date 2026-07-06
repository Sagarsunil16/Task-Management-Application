import { Box, Typography, styled } from "@mui/material";

export const CardWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: "12px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  cursor: "pointer",
  position: "relative",
  overflow: "hidden",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  "&:hover .task-card-actions": {
    opacity: 1,
  },
}));

export const HeaderBox = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "8px",
});

export const Title = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: "15px",
  fontWeight: 600,
  lineHeight: 1.3,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
}));

export const DescriptionText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "13px",
  lineHeight: 1.5,
  display: "-webkit-box",
  WebkitLineClamp: 3,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
}));

export const FooterBox = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "auto",
  paddingTop: "8px",
});

export const DateText = styled(Typography)<{ isoverdue?: boolean }>(({ theme, isoverdue }) => ({
  fontSize: "12px",
  color: isoverdue ? theme.palette.error.main : theme.palette.text.disabled,
  fontWeight: isoverdue ? 600 : 400,
  display: "flex",
  alignItems: "center",
  gap: "4px",
}));

export const ActionsBox = styled(Box)({
  display: "flex",
  gap: "4px",
});
