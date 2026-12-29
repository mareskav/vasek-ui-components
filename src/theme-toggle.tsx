"use client"

import { useSyncExternalStore } from "react"
import { cn } from "./cn"
import { THEME_STORAGE_KEY, type Theme } from "./theme-script"

export type ThemeToggleProps = {
  /** Accessible names of the button, by what a click does. */
  labels: { toDark: string; toLight: string }
  /** Theme the server renders, so that the usual icon is right before hydration. */
  initial?: Theme
  className?: string
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  return () => observer.disconnect()
}

const getTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"

function applyTheme(theme: Theme) {
  const apply = () => document.documentElement.setAttribute("data-theme", theme)
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
  // Cross-fade of the whole page where the browser can do it.
  if (!calm && document.startViewTransition) document.startViewTransition(apply)
  else apply()
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Private mode: the choice lasts until the page is closed.
  }
}

/** Switches `data-theme` on `<html>` and remembers it. Pair it with `themeScript`. */
export function ThemeToggle({ labels, initial = "light", className }: ThemeToggleProps) {
  // The server cannot know the theme; the icon follows after hydration.
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => initial)
  const dark = theme === "dark"
  const label = dark ? labels.toLight : labels.toDark
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => applyTheme(dark ? "light" : "dark")}
      className={cn(
        "inline-flex size-10 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 text-ui-muted",
        "hover:bg-[color-mix(in_srgb,var(--ui-muted)_14%,transparent)] hover:text-ui-text motion-safe:transition-colors",
        "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ui-accent focus-visible:outline-offset-2",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn(
          "size-5 motion-safe:transition-[rotate] motion-safe:duration-500",
          dark && "rotate-90"
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  )
}
