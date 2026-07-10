import { useEffect, useState } from 'react'
import { Modal } from '../components/Modal'
import { useTranslation } from '../i18n/useTranslation'
import { useFab } from '../App'

export function ShoppingPage() {
  const { t } = useTranslation()
  const [modalOpen, setModalOpen] = useState(false)
  const [itemName, setItemName] = useState('')
  const [quantity, setQuantity] = useState<number | ''>('')
  const [unit, setUnit] = useState('')
  const [note, setNote] = useState('')
  const { setFab } = useFab()

  useEffect(() => {
    setFab({
      visible: true,
      label: t.shopping.addItem,
      onClick: () => setModalOpen(true),
    })
    return () => setFab({ visible: false, label: '', onClick: () => {} })
  }, [t.shopping.addItem, setFab])

  const handleSave = () => {
    if (itemName.trim()) {
      const item = {
        name: itemName.trim(),
        quantity: quantity !== '' ? quantity : null,
        unit: unit.trim() || null,
        note: note.trim() || null,
      }
      console.log('New shopping item:', item)
      setModalOpen(false)
      setItemName('')
      setQuantity('')
      setUnit('')
      setNote('')
    }
  }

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

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t.shopping.addItem}
      >
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.shopping.itemName}
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder={t.shopping.itemNamePlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.shopping.quantity}
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : '')}
                placeholder={t.shopping.quantityPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.shopping.unit}
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder={t.shopping.unitPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.shopping.note}
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.shopping.notePlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--text-h)] transition-colors hover:border-[var(--accent)]"
            >
              {t.shopping.cancel}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white transition-colors hover:opacity-90"
            >
              {t.shopping.save}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}