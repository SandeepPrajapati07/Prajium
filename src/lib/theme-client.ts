import { THEME_STORAGE_KEY, themeToScene, type ThemeMode } from "@/config/theme";

/** Client-only: switch theme, persist it and notify listeners (header toggle, hero sky). */
export function setTheme(m: ThemeMode) {
  const d = document.documentElement;
  d.dataset.theme = m;
  d.dataset.time = themeToScene[m];
  try {
    localStorage.setItem(THEME_STORAGE_KEY, m);
  } catch {}
  window.dispatchEvent(new Event("themechange"));
}

export const readTheme = (): ThemeMode => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Time-of-day palette for the hero sky in light mode, from the visitor's local clock. */
export function skyForHour(h: number): "dawn" | "day" | "dusk" {
  if (h >= 5 && h < 9) return "dawn";
  if (h >= 9 && h < 16) return "day";
  return "dusk";
}
