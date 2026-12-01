"use client"

import * as React from "react"

/** "night" (dark) is the first-class theme; light is its daytime counterpart. "system" follows the OS. */
export type AitTheme = "light" | "dark" | "system"

interface ThemeContextValue {
  theme: AitTheme
  resolvedTheme: "light" | "dark"
  setTheme: (theme: AitTheme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)
const STORAGE_KEY = "ait-theme"

function systemTheme(): "light" | "dark" {
  if (typeof window === "undefined" || !window.matchMedia) return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function readStored(fallback: AitTheme): AitTheme {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    return v === "light" || v === "dark" || v === "system" ? v : fallback
  } catch {
    return fallback
  }
}

/**
 * Puts `.dark` / `.light` and `data-theme` on the target element (default: <html>), remembers the choice per viewer,
 * and follows the OS while the theme is "system". The tokens and every component read the class, nothing else.
 */
export function ThemeProvider({
  children,
  defaultTheme = "system",
  target,
}: {
  children: React.ReactNode
  defaultTheme?: AitTheme
  /** Element that carries the theme class. Defaults to document.documentElement. */
  target?: () => HTMLElement | null
}) {
  const [theme, setThemeState] = React.useState<AitTheme>(defaultTheme)
  const [system, setSystem] = React.useState<"light" | "dark">("light")

  React.useEffect(() => {
    setThemeState(readStored(defaultTheme))
    setSystem(systemTheme())
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)")
    const on = () => setSystem(mq.matches ? "dark" : "light")
    mq?.addEventListener("change", on)
    return () => mq?.removeEventListener("change", on)
  }, [defaultTheme])

  const resolvedTheme = theme === "system" ? system : theme

  React.useEffect(() => {
    const el = target?.() ?? document.documentElement
    if (!el) return
    el.classList.toggle("dark", resolvedTheme === "dark")
    el.classList.toggle("light", resolvedTheme === "light")
    el.setAttribute("data-theme", resolvedTheme)
  }, [resolvedTheme, target])

  const setTheme = React.useCallback((t: AitTheme) => {
    setThemeState(t)
    try {
      window.localStorage.setItem(STORAGE_KEY, t)
    } catch {
      /* private window: keep it for this session only */
    }
  }, [])

  const value = React.useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** Same shape as next-themes' hook, so shadcn code that calls useTheme() keeps working. */
export function useTheme(): ThemeContextValue {
  return (
    React.useContext(ThemeContext) ?? {
      theme: "system",
      resolvedTheme: systemTheme(),
      setTheme: () => {},
    }
  )
}
