import { Dialog, DialogTitle, DialogContent, DialogActions, Box, styled } from "@mui/material";

export const StyledDialog = styled(Dialog)({
  "& .MuiPaper-root": {
    borderRadius: "16px",
    padding: "8px",
    minWidth: "400px",
  },
});

export const StyledTitle = styled(DialogTitle)({
  fontWeight: 600,
  fontSize: "20px",
  paddingBottom: "16px",
});

export const FormContainer = styled(DialogContent)({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  paddingTop: "8px !important",
});

export const StyledActions = styled(DialogActions)({
  padding: "16px 24px",
  gap: "12px",
});

export const Row = styled(Box)({
  display: "flex",
  gap: "16px",
  "& > *": {
    flex: 1,
  },
});
