import { Dialog, DialogTitle, DialogContent, DialogActions, styled } from "@mui/material";

export const StyledDialog = styled(Dialog)({
  "& .MuiPaper-root": {
    borderRadius: "16px",
    padding: "8px",
    minWidth: "320px",
  },
});

export const StyledTitle = styled(DialogTitle)({
  fontWeight: 600,
  fontSize: "18px",
  paddingBottom: "8px",
});

export const StyledContent = styled(DialogContent)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: "14px",
  paddingBottom: "16px",
}));

export const StyledActions = styled(DialogActions)({
  padding: "8px 16px 16px",
  gap: "8px",
});
