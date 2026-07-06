import { Box, Typography, styled } from "@mui/material";

export const CardContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: "16px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.02)", // Very subtle shadow, matching Apple flat aesthetic
  border: `1px solid ${theme.palette.divider}`,
}));

export const IconContainer = styled(Box)<{ iconcolor: string }>(({ iconcolor }) => ({
  width: "40px",
  height: "40px",
  borderRadius: "10px",
  backgroundColor: iconcolor + "1A", // 10% opacity
  color: iconcolor,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

export const TitleText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "14px",
  fontWeight: 500,
}));

export const CountText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: "28px",
  fontWeight: 700,
  lineHeight: 1,
}));
