export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: ThemeMode = "light";

/** Scene palette used for each UI theme (see [data-time] tokens in globals.css). */
export const themeToScene: Record<ThemeMode, "day" | "night"> = { light: "day", dark: "night" };

/**
 * Runs before first paint so the saved theme is applied without a flash.
 * Light is the default; dark only when the visitor has chosen it.
 */
export const themeInitScript = `(function(){try{var m=localStorage.getItem('${THEME_STORAGE_KEY}');if(m!=='dark')m='light';var d=document.documentElement;d.dataset.theme=m;d.dataset.time=m==='dark'?'night':'day';}catch(e){}})();`;
