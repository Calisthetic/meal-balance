import { ChevronBackIcon, MoonIcon, SunIcon, CheckIcon } from '../icons/CommonIcons'
import { useTranslation } from '../../i18n/useTranslation'
import { useTheme } from '../../theme/useTheme'
import type { Theme, AccentColor } from '../../theme/theme'
import { ACCENT_COLORS } from '../../theme/theme'

type Props = {
  onBack: () => void
}

const ACCENT_COLOR_HEX: Record<AccentColor, string> = {
  purple: '#aa3bff',
  blue: '#3b82f6',
  green: '#10b981',
  yellow: '#f59e0b',
  orange: '#f97316',
  red: '#ef4444',
  pink: '#ec4899',
}

export function ThemeSettingsPanel({ onBack }: Props) {
  const { t } = useTranslation()
  const { theme, setTheme, accent, setAccent } = useTheme()

  const themeOptions: { id: Theme; label: string; Icon: typeof SunIcon }[] = [
    { id: 'light', label: t.functions.themeLight, Icon: SunIcon },
    { id: 'dark', label: t.functions.themeDark, Icon: MoonIcon },
  ]

  return (
    <section>
      <button
        type="button"
        onClick={onBack}
        className="mb-4 flex items-center gap-1 text-sm text-[var(--accent)] transition-opacity hover:opacity-80"
      >
        <ChevronBackIcon className="h-4 w-4" />
        {t.functions.back}
      </button>

      <h1 className="mb-1 text-2xl font-medium text-[var(--text-h)]">
        {t.functions.appearance}
      </h1>
      <p className="mb-6 text-sm text-[var(--text)]">
        {t.functions.appearanceDescription}
      </p>

      <h2 className="mb-3 text-lg font-medium text-[var(--text-h)]">
        {t.functions.theme}
      </h2>
      <p className="mb-4 text-sm text-[var(--text)]">
        {t.functions.themeDescription}
      </p>

      <div className="mb-8 grid grid-cols-2 gap-3">
        {themeOptions.map(({ id, label, Icon }) => {
          const isActive = theme === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              className={`flex flex-col items-center gap-3 rounded-xl border p-5 transition-all ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent-bg)] shadow-[var(--shadow)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  isActive
                    ? 'bg-[var(--accent)] text-white'
                    : 'bg-[var(--bg)] text-[var(--text-h)]'
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <span
                className={`text-sm font-medium ${
                  isActive ? 'text-[var(--accent)]' : 'text-[var(--text-h)]'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>

      <h2 className="mb-3 text-lg font-medium text-[var(--text-h)]">
        {t.functions.accent}
      </h2>
      <p className="mb-4 text-sm text-[var(--text)]">
        {t.functions.accentDescription}
      </p>

      <div className="flex flex-wrap gap-3">
        {ACCENT_COLORS.map((color) => {
          const isActive = accent === color
          return (
            <button
              key={color}
              type="button"
              onClick={() => setAccent(color)}
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all ${
                isActive
                  ? 'border-[var(--text-h)] scale-110'
                  : 'border-transparent hover:border-[var(--border)]'
              }`}
              style={{ backgroundColor: ACCENT_COLOR_HEX[color] }}
              aria-label={color}
            >
              {isActive && <CheckIcon className="h-6 w-6 text-white" />}
            </button>
          )
        })}
      </div>
    </section>
  )
}


