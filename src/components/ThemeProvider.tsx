"use client";

import { useEffect } from "react";
import { getSettings } from "@/lib/db";
import type { AppSettings } from "@/types/song";

function applyTheme(theme: AppSettings["theme"]) {
  const root = document.documentElement;
  root.classList.remove("theme-light", "theme-dark");

  if (theme === "light") root.classList.add("theme-light");
  if (theme === "dark") root.classList.add("theme-dark");
}

export function ThemeProvider() {
  useEffect(() => {
    void getSettings().then((settings) => applyTheme(settings.theme));

    const onStorage = () => {
      void getSettings().then((settings) => applyTheme(settings.theme));
    };

    window.addEventListener("chordbook-settings-changed", onStorage);
    return () => window.removeEventListener("chordbook-settings-changed", onStorage);
  }, []);

  return null;
}

export function notifyThemeChanged() {
  window.dispatchEvent(new Event("chordbook-settings-changed"));
}
