import React, { useEffect } from "react";
import { CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import { router } from "@/presentation/router/Router";
import { Toaster } from "react-hot-toast";

import { CustomThemeProvider } from "@/presentation/theme/ThemeContext";

export const App: React.FC = () => {
  // Sync state across tabs if another tab logs in or logs out
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "token" || e.key === "user") {
        window.location.reload();
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <CustomThemeProvider>
      <CssBaseline />
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </CustomThemeProvider>
  );
};
