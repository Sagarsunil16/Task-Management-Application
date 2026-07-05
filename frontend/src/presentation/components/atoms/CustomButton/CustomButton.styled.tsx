import { Button, styled } from "@mui/material";

export const StyledCustomButton = styled(Button)(() => ({
  // The base styles are handled by themeComponents.tsx
  // This allows for any specific custom overrides per component instance if needed
  position: "relative",
}));
