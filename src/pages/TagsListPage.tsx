import { useState, useEffect } from 'react'
import { Modal } from '../components/Modal'
import { CategoryOrderManager } from '../components/CategoryOrderManager'
import { useTranslation } from '../i18n/useTranslation'
import { useAuth } from '../auth/AuthProvider'
import { listTags, createTag, deleteTag, type TagKind } from '../db/tags'
import { getCategoryOrder, setCategoryOrder } from '../db/categories'
import type { RecipeTag } from '../types/db'
import { useFab } from '../App'

export function TagsListPage() {
  const { t } = useTranslation()
  const { userId } = useAuth()
  const [modalOpen, setModalOpen] = useState(false)
  const [tagName, setTagName] = useState('')
  const [tagType, setTagType] = useState<TagKind>('recipes')
  const [recipeTags, setRecipeTags] = useState<RecipeTag[]>([])
  const [productCategories, setProductCategories] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)
  const { setFab } = useFab()

  useEffect(() => {
    setFab({
      visible: true,
      label: t.tagsList.addTag,
      onClick: () => setModalOpen(true),
    })
    return () => setFab({ visible: false, label: '', onClick: () => {} })
  }, [t.tagsList.addTag, setFab])

  useEffect(() => {
    let active = true
    Promise.all([
      listTags('recipes', userId),
      getCategoryOrder(userId),
    ]).then(([tags, cats]) => {
      if (active) {
        setRecipeTags(tags)
        setProductCategories(cats)
        setLoaded(true)
      }
    })
    return () => { active = false }
  }, [userId])

  const handleSave = async () => {
    if (tagName.trim()) {
      if (tagType === 'recipes') {
        const tag = await createTag({ name: tagName.trim(), user_id: userId })
        setRecipeTags((prev) => [...prev, tag])
      } else {
        const next = [...productCategories, tagName.trim()]
        setProductCategories(next)
        await setCategoryOrder(userId, next)
      }
      setModalOpen(false)
      setTagName('')
    }
  }

  const handleDeleteTag = async (id: number) => {
    await deleteTag(id)
    setRecipeTags((prev) => prev.filter((t) => t.id !== id))
  }

  const handleDeleteCategory = async (cat: string) => {
    const next = productCategories.filter((c) => c !== cat)
    setProductCategories(next)
    await setCategoryOrder(userId, next)
  }

  if (!loaded) return null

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
            {t.tagsList.forRecipes}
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
            {t.tagsList.forProducts}
          </button>
        </div>

        {tagType === 'recipes' ? (
          <>
            {recipeTags.length === 0 ? (
              <div className="mt-8 text-center">
                <h2 className="text-lg font-medium text-[var(--text-h)]">
                  {t.tagsList.emptyTitle}
                </h2>
                <p className="mt-2 text-sm text-[var(--text)]">
                  {t.tagsList.emptyDescription}
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {recipeTags.map((tag) => (
                  <li
                    key={tag.id}
                    className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                  >
                    <span className="text-sm text-[var(--text-h)]">{tag.name}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteTag(tag.id)}
                      className="text-xs text-red-500 hover:text-red-600 transition-colors"
                    >
                      Удалить
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <CategoryOrderManager />
          </>
        )}
      </section>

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