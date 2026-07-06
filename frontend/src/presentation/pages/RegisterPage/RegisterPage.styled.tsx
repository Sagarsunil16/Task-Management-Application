import { Box, Typography, styled } from "@mui/material";
import { Link } from "react-router-dom";

export const FormBox = styled("form")({
  marginTop: "16px",
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

export const SubmitButtonWrapper = styled(Box)({
  marginTop: "24px",
  marginBottom: "16px",
});

export const FooterText = styled(Typography)(({ theme }) => ({
  textAlign: "center",
  color: theme.palette.text.secondary,
  fontSize: "14px",
}));

export const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.primary.main,
  textDecoration: "none",
  fontWeight: 600,
  "&:hover": {
    textDecoration: "underline",
  },
}));
