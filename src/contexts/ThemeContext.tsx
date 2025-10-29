"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { PaletteMode } from "@mui/material";

import { THEME_MODE_KEY } from "@/constants/persistentStorageKeys";

type ThemeModeContextProps = { mode: PaletteMode; toggle: () => void };
const ThemeModeContext = createContext<ThemeModeContextProps>({
  mode: "light",
  toggle: () => {},
});

export function ThemeModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PaletteMode>("light");

  useEffect(() => {
    (async () => {
      const stored = localStorage.getItem(THEME_MODE_KEY) as PaletteMode | null;
      if (stored === "light" || stored === "dark") setMode(stored);
      else
        setMode(
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
        );
    })();
  }, []);

  useEffect(() => localStorage.setItem(THEME_MODE_KEY, mode), [mode]);

  const value = useMemo<ThemeModeContextProps>(
    () => ({
      mode,
      toggle: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  );
}

export const useThemeMode = () => useContext(ThemeModeContext);
