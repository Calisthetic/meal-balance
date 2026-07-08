import {
  BookIcon,
  CalendarIcon,
  CartIcon,
  ListIcon,
} from '../icons/NavIcons'
import { useTranslation } from '../../i18n/useTranslation'
import type { TabId, TabItem } from '../../types/navigation'

const tabIcons = {
  diary: CalendarIcon,
  recipes: BookIcon,
  shopping: CartIcon,
  functions: ListIcon,
} as const

const tabIds: TabId[] = ['diary', 'recipes', 'shopping', 'functions']

type Props = {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

export function BottomNav({ activeTab, onTabChange }: Props) {
  const { t } = useTranslation()

  const tabs: (TabItem & { Icon: typeof CalendarIcon })[] = tabIds.map(
    (id) => ({
      id,
      label: t.nav[id],
      Icon: tabIcons[id],
    }),
  )

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border)] bg-[var(--bg)] pb-[env(safe-area-inset-bottom)]"
      aria-label={t.nav.ariaLabel}
    >
      <ul className="mx-auto flex max-w-lg">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onTabChange(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full flex-col items-center gap-1 py-2 text-xs transition-colors ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text)] hover:text-[var(--text-h)]'
                }`}
              >
                <Icon className="h-6 w-6" />
                <span>{label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
