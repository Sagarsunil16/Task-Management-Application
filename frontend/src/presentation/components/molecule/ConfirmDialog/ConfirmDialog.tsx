import React from "react";
import type { ConfirmDialogProps } from "./ConfirmDialogProps";
import { StyledDialog, StyledTitle, StyledContent, StyledActions } from "./ConfirmDialog.styled";
import { CustomButton } from "../../atoms/CustomButton/CustomButton";

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ open, title, message, onConfirm, onCancel, isLoading }) => {
  return (
    <StyledDialog open={open} onClose={isLoading ? undefined : onCancel} maxWidth="xs" fullWidth>
      <StyledTitle>{title}</StyledTitle>
      <StyledContent>{message}</StyledContent>
      <StyledActions>
        <CustomButton variant="outlined" onClick={onCancel} disabled={isLoading}>
          Cancel
        </CustomButton>
        <CustomButton variant="contained" color="error" onClick={onConfirm} disabled={isLoading}>
          {isLoading ? "Deleting..." : "Delete"}
        </CustomButton>
      </StyledActions>
    </StyledDialog>
  );
};
