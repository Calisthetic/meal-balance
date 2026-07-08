import { useState, useMemo } from 'react'
import { PlusIcon } from '../components/icons/CommonIcons'
import { Modal } from '../components/Modal'
import { useTranslation } from '../i18n/useTranslation'

type PriceType = 'kg' | 'package'

export function ProductDatabasePage() {
  const { t } = useTranslation()
  const [modalOpen, setModalOpen] = useState(false)
  const [name, setName] = useState('')
  const [calories, setCalories] = useState<number | ''>('')
  const [protein, setProtein] = useState<number | ''>('')
  const [fat, setFat] = useState<number | ''>('')
  const [carbs, setCarbs] = useState<number | ''>('')
  const [priceType, setPriceType] = useState<PriceType>('kg')
  const [pricePerKg, setPricePerKg] = useState<number | ''>('')
  const [pricePerPackage, setPricePerPackage] = useState<number | ''>('')
  const [packageWeight, setPackageWeight] = useState<number | ''>('')
  
  // Calculate price per kg when package price/weight change
  const calculatedPricePerKg = useMemo(() => {
    if (priceType === 'kg') return pricePerKg
    if (pricePerPackage && packageWeight && packageWeight > 0) {
      const kg = packageWeight / 1000
      return Number(((pricePerPackage as number) / kg).toFixed(2))
    }
    return 0
  }, [priceType, pricePerPackage, packageWeight, pricePerKg])

  const handleSave = () => {
    if (name.trim()) {
      const product = {
        name,
        calories,
        protein,
        fat,
        carbs,
        priceType,
        pricePerKg: priceType === 'kg' ? pricePerKg : undefined,
        pricePerPackage: priceType === 'package' ? pricePerPackage : undefined,
        packageWeight: priceType === 'package' ? packageWeight : undefined,
      }
      console.log('New product:', product)
      setModalOpen(false)
      setName('')
      setCalories('')
      setProtein('')
      setFat('')
      setCarbs('')
      setPricePerKg('')
      setPricePerPackage('')
      setPackageWeight('')
    }
  }

  return (
    <>
      <section>
        <h1 className="mb-6 text-2xl font-medium text-[var(--text-h)]">
          {t.productDatabase.title}
        </h1>

        <div className="mt-8 text-center">
          <h2 className="text-lg font-medium text-[var(--text-h)]">
            {t.productDatabase.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--text)]">
            {t.productDatabase.emptyDescription}
          </p>
        </div>
      </section>

      <div className="fixed right-0 left-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 pointer-events-none">
        <div className="mx-auto max-w-lg flex justify-end pr-4">
          <button
            type="button"
            aria-label={t.productDatabase.addProduct}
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
        title={t.productDatabase.addProduct}
      >
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.productDatabase.productName}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.productDatabase.productNamePlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.productDatabase.caloriesPer100g}
              </label>
              <input
                type="number"
                step="0.1"
                value={calories}
                onChange={(e) =>
                  setCalories(e.target.value ? Number(e.target.value) : '')
                }
                placeholder={t.productDatabase.caloriesPer100gPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.productDatabase.proteinPer100g}
              </label>
              <input
                type="number"
                step="0.1"
                value={protein}
                onChange={(e) =>
                  setProtein(e.target.value ? Number(e.target.value) : '')
                }
                placeholder={t.productDatabase.proteinPer100gPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.productDatabase.fatPer100g}
              </label>
              <input
                type="number"
                step="0.1"
                value={fat}
                onChange={(e) =>
                  setFat(e.target.value ? Number(e.target.value) : '')
                }
                placeholder={t.productDatabase.fatPer100gPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.productDatabase.carbsPer100g}
              </label>
              <input
                type="number"
                step="0.1"
                value={carbs}
                onChange={(e) =>
                  setCarbs(e.target.value ? Number(e.target.value) : '')
                }
                placeholder={t.productDatabase.carbsPer100gPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.productDatabase.priceType}
            </label>
            <div className="grid grid-cols-2 gap-2 rounded-lg bg-[var(--surface)] p-1">
              <button
                type="button"
                onClick={() => setPriceType('kg')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  priceType === 'kg'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-h)] hover:text-[var(--accent)]'
                }`}
              >
                {t.productDatabase.pricePerKg}
              </button>
              <button
                type="button"
                onClick={() => setPriceType('package')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  priceType === 'package'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-h)] hover:text-[var(--accent)]'
                }`}
              >
                {t.productDatabase.pricePerPackage}
              </button>
            </div>
          </div>

          {priceType === 'kg' && (
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.productDatabase.pricePerKg}
              </label>
              <input
                type="number"
                step="0.01"
                value={pricePerKg}
                onChange={(e) =>
                  setPricePerKg(e.target.value ? Number(e.target.value) : '')
                }
                placeholder={t.productDatabase.pricePerKgPlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </div>
          )}

          {priceType === 'package' && (
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                  {t.productDatabase.pricePerPackage}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={pricePerPackage}
                  onChange={(e) =>
                    setPricePerPackage(
                      e.target.value ? Number(e.target.value) : ''
                    )
                  }
                  placeholder={t.productDatabase.pricePerPackagePlaceholder}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                  {t.productDatabase.packageWeight}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={packageWeight}
                  onChange={(e) =>
                    setPackageWeight(
                      e.target.value ? Number(e.target.value) : ''
                    )
                  }
                  placeholder={t.productDatabase.packageWeightPlaceholder}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-[var(--text-h)]">
                  Цена за кг (рассчитано)
                </label>
                <div className="text-lg font-bold text-[var(--accent)]">
                  {calculatedPricePerKg}
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--text-h)] transition-colors hover:border-[var(--accent)]"
            >
              {t.productDatabase.cancel}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white transition-colors hover:opacity-90"
            >
              {t.productDatabase.save}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}
