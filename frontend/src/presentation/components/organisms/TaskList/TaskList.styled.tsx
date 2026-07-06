import { Box, styled } from "@mui/material";

export const ListGrid = styled(Box)({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "20px",
  width: "100%",
});
