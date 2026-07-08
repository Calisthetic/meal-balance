import { useState } from 'react'
import { PlusIcon } from '../components/icons/CommonIcons'
import { Modal } from '../components/Modal'
import { useTranslation } from '../i18n/useTranslation'

type TagType = 'recipes' | 'products'

export function TagsListPage() {
  const { t } = useTranslation()
  const [modalOpen, setModalOpen] = useState(false)
  const [tagName, setTagName] = useState('')
  const [tagType, setTagType] = useState<TagType>('recipes')

  const handleSave = () => {
    if (tagName.trim()) {
      console.log('New tag:', tagName, 'type:', tagType)
      setModalOpen(false)
      setTagName('')
    }
  }

  return (
    <>
      <section>
        <h1 className="mb-6 text-2xl font-medium text-[var(--text-h)]">
          {t.tagsList.title}
        </h1>
        
        {/* Tags toggle */}
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setTagType('recipes')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tagType === 'recipes'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-h)] hover:text-[var(--accent)]'
            }`}
          >
            Теги для рецептов
          </button>
          <button
            type="button"
            onClick={() => setTagType('products')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tagType === 'products'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-h)] hover:text-[var(--accent)]'
            }`}
          >
            Теги для продуктов
          </button>
        </div>

        <div className="mt-8 text-center">
          <h2 className="text-lg font-medium text-[var(--text-h)]">
            {t.tagsList.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--text)]">
            {t.tagsList.emptyDescription}
          </p>
        </div>
      </section>

      <div className="fixed right-0 left-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 pointer-events-none">
        <div className="mx-auto max-w-lg flex justify-end pr-4">
          <button
            type="button"
            aria-label={t.tagsList.addTag}
            onClick={() => setModalOpen(true)}
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <PlusIcon className="h-7 w-7" />
          </button>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t.tagsList.addTag}
      >
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.tagsList.tagName}
            </label>
            <input
              type="text"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              placeholder={t.tagsList.tagNamePlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              autoFocus
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--text-h)] transition-colors hover:border-[var(--accent)]"
            >
              {t.tagsList.cancel}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white transition-colors hover:opacity-90"
            >
              {t.tagsList.save}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}
