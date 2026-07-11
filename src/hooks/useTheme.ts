"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  getSettings,
  getSettingsServerSnapshot,
  saveSettings,
  subscribeSettings,
} from "@/lib/storage";
import type { ThemeMode } from "@/lib/types";

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.toggle("dark", isDark);
}

export function useTheme() {
  const settings = useSyncExternalStore(
    subscribeSettings,
    getSettings,
    getSettingsServerSnapshot
  );
  const theme = settings.theme;

  useEffect(() => {
    applyTheme(theme);
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyTheme("system");
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [theme]);

  const setTheme = useCallback((next: ThemeMode) => {
    saveSettings({ theme: next });
  }, []);

  return { theme, setTheme };
}
