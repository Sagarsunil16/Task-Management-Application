import React from "react";
import { CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import { router } from "@/presentation/router/Router";
import { Toaster } from "react-hot-toast";

import { CustomThemeProvider } from "@/presentation/theme/ThemeContext";

export const App: React.FC = () => {
  return (
    <CustomThemeProvider>
      <CssBaseline />
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </CustomThemeProvider>
  );
};
