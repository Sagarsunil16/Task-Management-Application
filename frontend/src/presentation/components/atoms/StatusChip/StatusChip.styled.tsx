import { Box, styled } from "@mui/material";

export const ChipContainer = styled(Box)<{ chipcolor: string }>(({ chipcolor }) => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 10px",
  borderRadius: "6px",
  backgroundColor: chipcolor + "1A", // 10% opacity
  color: chipcolor,
  fontSize: "13px",
  fontWeight: 500,
  lineHeight: 1.2,
  border: `1px solid ${chipcolor}33`, // 20% opacity border
}));

export const Dot = styled(Box)<{ dotcolor: string }>(({ dotcolor }) => ({
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  backgroundColor: dotcolor,
  marginRight: "6px",
}));
