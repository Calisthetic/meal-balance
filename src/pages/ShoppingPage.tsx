import { PlusIcon } from '../components/icons/CommonIcons'
import { useTranslation } from '../i18n/useTranslation'

export function ShoppingPage() {
  const { t } = useTranslation()

  return (
    <>
      <section>
        <h1 className="mb-2 text-2xl font-medium text-[var(--text-h)]">
          {t.shopping.title}
        </h1>
        <p className="text-[var(--text)]">{t.shopping.description}</p>

        <div className="mt-8 text-center">
          <h2 className="text-lg font-medium text-[var(--text-h)]">
            {t.shopping.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--text)]">
            {t.shopping.emptyDescription}
          </p>
        </div>
      </section>

      <div className="fixed right-0 left-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 pointer-events-none">
        <div className="mx-auto max-w-lg flex justify-end pr-4">
          <button
            type="button"
            aria-label={t.shopping.addItem}
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <PlusIcon className="h-7 w-7" />
          </button>
        </div>
      </div>
    </>
  )
}
