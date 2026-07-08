export type Theme = 'light' | 'dark'
export type AccentColor =
  | 'purple'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'pink'

const THEME_STORAGE_KEY = 'meal-balance-theme'
const ACCENT_STORAGE_KEY = 'meal-balance-accent'

export const ACCENT_COLORS: AccentColor[] = [
  'purple',
  'blue',
  'green',
  'yellow',
  'orange',
  'red',
  'pink',
]

export function detectTheme(): Theme {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function detectAccent(): AccentColor {
  const stored = localStorage.getItem(ACCENT_STORAGE_KEY)
  if (stored && ACCENT_COLORS.includes(stored as AccentColor)) {
    return stored as AccentColor
  }
  return 'purple'
}

export function persistTheme(theme: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

export function persistAccent(accent: AccentColor) {
  localStorage.setItem(ACCENT_STORAGE_KEY, accent)
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
}

export function applyAccent(accent: AccentColor) {
  document.documentElement.dataset.accent = accent
}
