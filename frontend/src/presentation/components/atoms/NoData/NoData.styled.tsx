import { Box, Typography, styled } from "@mui/material";

export const NoDataContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px",
  textAlign: "center",
  width: "100%",
  minHeight: "200px",
});

export const StyledTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "16px",
  fontWeight: 500,
  marginTop: "16px",
}));
