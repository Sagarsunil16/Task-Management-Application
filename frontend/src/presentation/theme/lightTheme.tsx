import { createTheme } from "@mui/material";
import { themeColors } from "@/presentation/theme/themeColor";
import { themeComponents } from "@/presentation/theme/themeComponents";

const appleFontFamily =
  '"SF Pro Text", "Inter", system-ui, -apple-system, sans-serif';
const appleDisplayFontFamily =
  '"SF Pro Display", "Inter", system-ui, -apple-system, sans-serif';

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: themeColors.primary,
    secondary: themeColors.secondary,
    background: {
      default: themeColors.background.light,
      paper: themeColors.background.lightPaper,
    },
    text: {
      primary: themeColors.text.lightPrimary,
      secondary: themeColors.text.lightSecondary,
    },
    divider: themeColors.divider.soft,
    error: themeColors.error,
    warning: themeColors.warning,
    info: themeColors.info,
    success: themeColors.success,
  },
  typography: {
    fontFamily: appleFontFamily,
    h1: {
      fontFamily: appleDisplayFontFamily,
      fontWeight: 600,
      letterSpacing: "-0.374px",
    },
    h2: {
      fontFamily: appleDisplayFontFamily,
      fontWeight: 600,
      letterSpacing: "-0.374px",
    },
    h3: {
      fontFamily: appleDisplayFontFamily,
      fontWeight: 600,
      letterSpacing: "-0.374px",
    },
    h4: {
      fontFamily: appleDisplayFontFamily,
      fontSize: "40px",
      fontWeight: 600,
      lineHeight: 1.1,
      letterSpacing: 0,
    },
    h5: {
      fontFamily: appleDisplayFontFamily,
      fontSize: "28px",
      fontWeight: 400,
      lineHeight: 1.14,
      letterSpacing: "0.196px",
    },
    h6: {
      fontFamily: appleDisplayFontFamily,
      fontSize: "21px",
      fontWeight: 600,
      lineHeight: 1.19,
      letterSpacing: "0.231px",
    },
    body1: {
      fontFamily: appleFontFamily,
      fontSize: "17px",
      fontWeight: 400,
      lineHeight: 1.47,
      letterSpacing: "-0.374px",
    },
    body2: {
      fontFamily: appleFontFamily,
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: 1.43,
      letterSpacing: "-0.224px",
    },
    button: {
      fontFamily: appleFontFamily,
      fontSize: "17px",
      fontWeight: 400,
    },
  },
  components: themeComponents,
});
