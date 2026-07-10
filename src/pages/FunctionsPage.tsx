import { useState } from 'react'
import {
  ChevronRightIcon,
  MoonIcon,
  SunIcon,
  DatabaseIcon,
  TagIcon,
  UserIcon,
  FolderOpenIcon,
  BookOpenIcon,
  ChevronBackIcon,
  PaintBrushIcon,
} from '../components/icons/CommonIcons'
import { ThemeSettingsPanel } from '../components/functions/ThemeSettingsPanel'
import { useTranslation } from '../i18n/useTranslation'
import type { Locale } from '../i18n/I18nProvider'
import { useTheme } from '../theme/useTheme'
import { ProfilePage } from './ProfilePage'
import { ProductDatabasePage } from './ProductDatabasePage'
import { TagsListPage } from './TagsListPage'
import { DataManagerPage } from './DataManagerPage'
import { GuidePage } from './GuidePage'

type FunctionsView =
  | 'main'
  | 'theme'
  | 'profile'
  | 'products'
  | 'tags'
  | 'dataManager'
  | 'guide'

export function FunctionsPage() {
  const { t, locale, setLocale } = useTranslation()
  const { theme } = useTheme()
  const [view, setView] = useState<FunctionsView>('main')

  const languages: { id: Locale; label: string }[] = [
    { id: 'ru', label: t.functions.languageRu },
    { id: 'en', label: t.functions.languageEn },
  ]

  // Menu items — guide is first, language/theme moved to the end.
  const menuItems = [
    {
      label: t.functions.guide,
      Icon: BookOpenIcon,
      view: 'guide' as const,
    },
    {
      label: t.functions.productDatabase,
      Icon: DatabaseIcon,
      view: 'products' as const,
    },
    {
      label: t.functions.tagsList,
      Icon: TagIcon,
      view: 'tags' as const,
    },
    {
      label: t.functions.profile,
      Icon: UserIcon,
      view: 'profile' as const,
    },
    {
      label: t.functions.dataManager,
      Icon: FolderOpenIcon,
      view: 'dataManager' as const,
    },
  ]

  switch (view) {
    case 'theme':
      return <ThemeSettingsPanel onBack={() => setView('main')} />
    case 'profile':
      return (
        <>
          <button
            type="button"
            onClick={() => setView('main')}
            className="mb-4 flex items-center gap-1 text-sm text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <ChevronBackIcon className="h-4 w-4" />
            {t.functions.back}
          </button>
          <ProfilePage />
        </>
      )
    case 'products':
      return (
        <>
          <button
            type="button"
            onClick={() => setView('main')}
            className="mb-4 flex items-center gap-1 text-sm text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <ChevronBackIcon className="h-4 w-4" />
            {t.functions.back}
          </button>
          <ProductDatabasePage />
        </>
      )
    case 'tags':
      return (
        <>
          <button
            type="button"
            onClick={() => setView('main')}
            className="mb-4 flex items-center gap-1 text-sm text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <ChevronBackIcon className="h-4 w-4" />
            {t.functions.back}
          </button>
          <TagsListPage />
        </>
      )
    case 'dataManager':
      return (
        <>
          <button
            type="button"
            onClick={() => setView('main')}
            className="mb-4 flex items-center gap-1 text-sm text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <ChevronBackIcon className="h-4 w-4" />
            {t.functions.back}
          </button>
          <DataManagerPage />
        </>
      )
    case 'guide':
      return (
        <>
          <button
            type="button"
            onClick={() => setView('main')}
            className="mb-4 flex items-center gap-1 text-sm text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <ChevronBackIcon className="h-4 w-4" />
            {t.functions.back}
          </button>
          <GuidePage />
        </>
      )
    default:
      return (
        <section>
          <h1 className="mb-6 text-2xl font-medium text-[var(--text-h)]">
            {t.functions.title}
          </h1>

          <div className="space-y-2">
            {menuItems.map(({ label, Icon, view: targetView }) => (
              <button
                key={label}
                type="button"
                onClick={() => setView(targetView)}
                className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-sm font-medium text-[var(--text-h)]">
                  {label}
                </div>
                <ChevronRightIcon className="ml-auto h-5 w-5 shrink-0 text-[var(--text)]" />
              </button>
            ))}
          </div>

          {/* Language & theme moved to the end */}
          <div className="mt-6 space-y-4">
            <div>
              <h2 className="mb-2 text-sm font-medium text-[var(--text-h)]">
                {t.functions.language}
              </h2>
              <div className="flex gap-2">
                {languages.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setLocale(id)}
                    className={`rounded-lg border px-4 py-2 text-sm transition-colors ${
                      locale === id
                        ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--text-h)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-2 text-sm font-medium text-[var(--text-h)]">
                {t.functions.appearance}
              </h2>
              <button
                type="button"
                onClick={() => setView('theme')}
                className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-bg)] text-[var(--accent)]">
                  <PaintBrushIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-[var(--text-h)]">
                    {t.functions.appearance}
                  </div>
                  <div className="text-xs text-[var(--text)]">
                    {theme === 'light'
                      ? t.functions.themeLight
                      : t.functions.themeDark}
                  </div>
                </div>
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text)]" />
              </button>
            </div>
          </div>
        </section>
      )
  }
}