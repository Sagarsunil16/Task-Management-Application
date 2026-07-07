import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import type { ReactNode } from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import type { Theme } from "@mui/material";
import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";
import { GlobalStyles } from "@mui/material";

interface ThemeContextType {
  mode: "light" | "dark";
  toggleTheme: () => void;
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useGetTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useGetTheme must be used within a ThemeProvider");
  }
  return context;
};

interface CustomThemeProviderProps {
  children: ReactNode;
}

export const CustomThemeProvider: React.FC<CustomThemeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    return (saved as "light" | "dark") || "light";
  });

  const toggleTheme = () => {
    setMode((prev) => {
      const newMode = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", newMode);
      return newMode;
    });
  };

  const theme = useMemo(() => (mode === "light" ? lightTheme : darkTheme), [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const globalTokens = {
    ':root': {
      '--bg-default': '#faf9ff',
      '--bg-paper': '#ffffff',
      '--bg-surface-low': '#f1f3ff',
      '--bg-surface-high': '#e9edff',
      '--text-primary': '#051a3e',
      '--text-secondary': '#434654',
      '--text-outline': '#737685',
      '--border-variant': 'rgba(195, 198, 214, 0.5)',
      '--border-variant-soft': 'rgba(195, 198, 214, 0.3)',
      '--glass-bg': 'rgba(250, 249, 255, 0.8)',
      '--glass-card': 'rgba(255, 255, 255, 0.7)',
      '--glass-border': 'rgba(255, 255, 255, 0.5)',
      '--hover-bg': 'rgba(0, 61, 155, 0.05)',
    },
    ':root[data-theme="dark"]': {
      '--bg-default': '#0f172a',
      '--bg-paper': '#1e293b',
      '--bg-surface-low': '#1e293b',
      '--bg-surface-high': '#334155',
      '--text-primary': '#f8fafc',
      '--text-secondary': '#cbd5e1',
      '--text-outline': '#94a3b8',
      '--border-variant': 'rgba(51, 65, 85, 0.8)',
      '--border-variant-soft': 'rgba(51, 65, 85, 0.5)',
      '--glass-bg': 'rgba(15, 23, 42, 0.8)',
      '--glass-card': 'rgba(30, 41, 59, 0.7)',
      '--glass-border': 'rgba(51, 65, 85, 0.5)',
      '--hover-bg': 'rgba(255, 255, 255, 0.05)',
    }
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, theme }}>
      <MuiThemeProvider theme={theme}>
        <GlobalStyles styles={globalTokens} />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
