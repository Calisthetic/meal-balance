import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthProvider'
import { getCategoryOrder, setCategoryOrder } from '../db/categories'
import { useTranslation } from '../i18n/useTranslation'

/**
 * Lets the user change the display order of product categories.
 * Reordering is done with up/down buttons (works on touch and mouse) and
 * persists through the shared data layer (Turso when signed in, Dexie locally).
 */
export function CategoryOrderManager() {
  const { t } = useTranslation()
  const { userId } = useAuth()
  const [categories, setCategories] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    getCategoryOrder(userId).then((cats) => {
      if (active) {
        setCategories(cats)
        setLoaded(true)
      }
    })
    return () => {
      active = false
    }
  }, [userId])

  const persist = (next: string[]) => {
    setCategories(next)
    void setCategoryOrder(userId, next)
  }

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir
    if (target < 0 || target >= categories.length) return
    const next = [...categories]
    ;[next[index], next[target]] = [next[target], next[index]]
    persist(next)
  }

  if (!loaded) return null

  return (
    <div className="mt-6">
      <h2 className="mb-2 text-sm font-medium text-[var(--text-h)]">
        {t.productDatabase.categoryOrder ?? 'Порядок категорий'}
      </h2>
      <ul className="space-y-2">
        {categories.map((cat, index) => (
          <li
            key={cat}
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
          >
            <span className="text-sm text-[var(--text-h)]">{cat}</span>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Вверх"
                disabled={index === 0}
                onClick={() => move(index, -1)}
                className="rounded-md border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-h)] transition-colors enabled:hover:border-[var(--accent)] enabled:hover:text-[var(--accent)] disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label="Вниз"
                disabled={index === categories.length - 1}
                onClick={() => move(index, 1)}
                className="rounded-md border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-h)] transition-colors enabled:hover:border-[var(--accent)] enabled:hover:text-[var(--accent)] disabled:opacity-40"
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}