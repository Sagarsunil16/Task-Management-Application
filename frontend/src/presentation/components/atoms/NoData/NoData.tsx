import React from "react";
import type { NoDataProps } from "./NoDataProps";
import { NoDataContainer, StyledTypography } from "./NoData.styled";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";

export const NoData: React.FC<NoDataProps> = ({ message = "No data available" }) => {
  return (
    <NoDataContainer>
      <AssignmentOutlinedIcon sx={{ fontSize: "64px", color: "text.disabled", opacity: 0.5 }} />
      <StyledTypography>{message}</StyledTypography>
    </NoDataContainer>
  );
};
