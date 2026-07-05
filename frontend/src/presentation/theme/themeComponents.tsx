import type { ThemeOptions } from "@mui/material";

export const themeComponents: ThemeOptions["components"] = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: "9999px", // Pill shape
        textTransform: "none",
        fontWeight: 400,
        boxShadow: "none",
        padding: "11px 22px",
        transition: "transform 0.1s ease-in-out, background-color 0.2s",
        "&:hover": {
          boxShadow: "none",
        },
        "&:active": {
          transform: "scale(0.95)",
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "9999px", // Search input pill shape
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: "18px", // Store utility card radius
        boxShadow: "none", // No drop-shadows on cards
        backgroundImage: "none",
        border: "1px solid var(--mui-palette-divider)", // Hairline
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        backgroundImage: "none",
        boxShadow: "none", // Strip out all shadows
      },
    },
  },
};
