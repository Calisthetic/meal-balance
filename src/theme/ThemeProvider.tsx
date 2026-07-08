import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  applyTheme,
  detectTheme,
  persistTheme,
  type Theme,
  applyAccent,
  detectAccent,
  persistAccent,
  type AccentColor,
} from './theme'

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  accent: AccentColor
  setAccent: (accent: AccentColor) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(detectTheme)
  const [accent, setAccentState] = useState<AccentColor>(detectAccent)

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
    persistTheme(next)
    applyTheme(next)
  }, [])

  const setAccent = useCallback((next: AccentColor) => {
    setAccentState(next)
    persistAccent(next)
    applyAccent(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }, [setTheme, theme])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    applyAccent(accent)
  }, [accent])

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, accent, setAccent }),
    [theme, setTheme, toggleTheme, accent, setAccent],
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}
