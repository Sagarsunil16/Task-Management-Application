import { Box, styled } from "@mui/material";

export const FullScreenContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  backgroundColor: theme.palette.background.default,
}));

export const InlineContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  padding: "24px",
});
