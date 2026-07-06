import { Box, styled } from "@mui/material";

export const BadgeContainer = styled(Box)<{ badgecolor: string }>(({ badgecolor }) => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 8px",
  borderRadius: "9999px",
  backgroundColor: badgecolor + "1A", // 10% opacity
  color: badgecolor,
  fontSize: "12px",
  fontWeight: 600,
  lineHeight: 1,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  border: `1px solid ${badgecolor}33`, // 20% opacity border
}));
