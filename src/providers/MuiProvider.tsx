"use client";

import { PropsWithChildren, useMemo } from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

import { useThemeMode } from "@/contexts/ThemeContext";

export default function MuiProvider({ children }: PropsWithChildren) {
  const { mode } = useThemeMode();
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
