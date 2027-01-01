export type Theme = "light" | "dark"

/** Where `ThemeToggle` keeps the choice in localStorage. */
export const THEME_STORAGE_KEY = "theme"

/**
 * Script to inline in `<head>`: before the first paint it sets `data-theme` on `<html>` to the
 * saved choice. Without one it uses `initial`, by default the system preference.
 */
export function themeScript(initial: Theme | "system" = "system") {
  const fallback =
    initial === "system"
      ? `matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"`
      : JSON.stringify(initial)
  return `(function(){var t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=${fallback};document.documentElement.setAttribute("data-theme",t)})()`
}
