import { useState } from 'react'
import { PlusIcon } from '../components/icons/CommonIcons'
import { FavoriteIcon, FilterIcon, SearchIcon } from '../components/icons/RecipeIcons'
import { CreateRecipeModal } from '../components/recipes/CreateRecipeModal'
import { useTranslation } from '../i18n/useTranslation'

export function RecipesPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section>
        <h1 className="mb-4 text-2xl font-medium text-[var(--text-h)]">
          {t.recipes.title}
        </h1>

        <div className="flex items-center gap-2">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">{t.recipes.searchAriaLabel}</span>
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.recipes.searchPlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] py-2.5 pr-3 pl-9 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />
          </label>

          <button
            type="button"
            aria-label={t.recipes.filterAriaLabel}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-h)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FilterIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label={t.recipes.favoritesAriaLabel}
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly((prev) => !prev)}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              favoritesOnly
                ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--text-h)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            <FavoriteIcon className="h-5 w-5" filled={favoritesOnly} />
          </button>
        </div>

        {query && (
          <p className="mt-4 text-sm text-[var(--text)]">
            {t.recipes.searchResult}: «${query}»
          </p>
        )}

        <div className="mt-8 text-center">
          <h2 className="text-lg font-medium text-[var(--text-h)]">
            {t.recipes.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--text)]">
            {t.recipes.emptyDescription}
          </p>
        </div>
      </section>

      <div className="fixed right-0 left-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 pointer-events-none">
        <div className="mx-auto max-w-lg flex justify-end pr-4">
          <button
            type="button"
            aria-label={t.recipes.addRecipe}
            onClick={() => setModalOpen(true)}
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <PlusIcon className="h-7 w-7" />
          </button>
        </div>
      </div>

      <CreateRecipeModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
