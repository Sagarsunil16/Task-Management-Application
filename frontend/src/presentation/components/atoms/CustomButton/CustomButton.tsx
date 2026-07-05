import React from "react";
import { CircularProgress } from "@mui/material";
import { StyledCustomButton } from "./CustomButton.styled";
import type { CustomButtonProps } from "./CustomButtonProps";

export const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  isLoading = false,
  disabled,
  ...props
}) => {
  return (
    <StyledCustomButton disabled={isLoading || disabled} {...props}>
      {isLoading ? <CircularProgress size={24} color="inherit" /> : children}
    </StyledCustomButton>
  );
};
