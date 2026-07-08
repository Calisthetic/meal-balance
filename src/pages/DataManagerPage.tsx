import { useTranslation } from '../i18n/useTranslation'

export function DataManagerPage() {
  const { t } = useTranslation()

  const handleDelete = (action: string) => {
    console.log(`Performing action: ${action}`)
  }

  return (
    <section className="pb-24">
      <h1 className="mb-6 text-2xl font-medium text-[var(--text-h)]">
        {t.dataManager.title}
      </h1>
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => handleDelete('deleteTags')}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--text-h)] hover:border-red-500 hover:text-red-500 transition-colors"
        >
          Удалить мои теги
        </button>
        <button
          type="button"
          onClick={() => handleDelete('deleteProducts')}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--text-h)] hover:border-red-500 hover:text-red-500 transition-colors"
        >
          Удалить мои продукты
        </button>
        <button
          type="button"
          onClick={() => handleDelete('clearLikes')}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--text-h)] hover:border-red-500 hover:text-red-500 transition-colors"
        >
          Убрать все лайки
        </button>
        <button
          type="button"
          onClick={() => handleDelete('clearFavorites')}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--text-h)] hover:border-red-500 hover:text-red-500 transition-colors"
        >
          Очистить избранное
        </button>
        <button
          type="button"
          onClick={() => handleDelete('deleteRecipes')}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm font-medium text-[var(--text-h)] hover:border-red-500 hover:text-red-500 transition-colors"
        >
          Удалить мои рецепты
        </button>
        <button
          type="button"
          onClick={() => handleDelete('deleteAll')}
          className="w-full rounded-lg bg-red-500 px-4 py-3 text-left text-sm font-medium text-white hover:bg-red-600 transition-colors"
        >
          Удалить всё
        </button>
      </div>
    </section>
  )
}
