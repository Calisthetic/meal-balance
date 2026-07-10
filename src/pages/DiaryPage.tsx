import { useEffect, useState } from 'react'
import { DateStrip } from '../components/diary/DateStrip'
import { Modal } from '../components/Modal'
import { useTranslation } from '../i18n/useTranslation'
import { getMonthYear, startOfDay } from '../utils/date'
import { useFab } from '../App'

// Mock data
const mockDailyGoal = {
  calories: 2200,
  protein: 160,
  fat: 70,
  carbs: 250
}

const mockEaten = {
  calories: 1650,
  protein: 130,
  fat: 60,
  carbs: 180
}

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'] as const
type MealType = typeof MEAL_TYPES[number]

const ProgressBar = ({
  label,
  current,
  goal,
  unit
}: {
  label: string
  current: number
  goal: number
  unit: string
}) => {
  const percentage = Math.min(100, Math.round((current / goal) * 100))
  const isOver = current > goal
  const barWidth = `${Math.min(percentage, 100)}%`

  return (
    <div className="mb-3">
      <div className="mb-1 flex justify-between text-xs">
        <span className="font-medium text-[var(--text-h)]">{label}</span>
        <span
          className={`font-bold ${
            isOver ? 'text-red-500' : 'text-[var(--accent)]'
          }`}
        >
          {current}/{goal} {unit} ({percentage}%)
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOver
              ? 'bg-red-500'
              : 'bg-gradient-to-r from-red-500 via-yellow-500 to-green-500'
          }`}
          style={{ width: barWidth }}
        />
      </div>
    </div>
  )
}

export function DiaryPage() {
  const { t, locale } = useTranslation()
  const localeTag = locale === 'ru' ? 'ru-RU' : 'en-US'
  const [selectedDate, setSelectedDate] = useState(startOfDay(new Date()))
  const [modalOpen, setModalOpen] = useState(false)
  const [mealType, setMealType] = useState<MealType>('breakfast')
  const [productName, setProductName] = useState('')
  const [weight, setWeight] = useState<number | ''>('')
  const { setFab } = useFab()

  const mealTypeLabels: Record<MealType, string> = {
    breakfast: t.diary.mealBreakfast,
    lunch: t.diary.mealLunch,
    dinner: t.diary.mealDinner,
    snack: t.diary.mealSnack,
  }

  // Register FAB on mount
  useEffect(() => {
    setFab({
      visible: true,
      label: t.diary.addEntry,
      onClick: () => setModalOpen(true),
    })
    return () => setFab({ visible: false, label: '', onClick: () => {} })
  }, [t.diary.addEntry, setFab])

  const handleSave = () => {
    if (productName.trim()) {
      const entry = {
        date: selectedDate.toISOString().slice(0, 10),
        mealType,
        productName: productName.trim(),
        weight: weight !== '' ? weight : null,
      }
      console.log('New diary entry:', entry)
      setModalOpen(false)
      setProductName('')
      setWeight('')
    }
  }

  return (
    <>
      <section>
        <DateStrip selectedDate={selectedDate} onDateChange={setSelectedDate} />

        <h1 className="mb-6 text-xl font-medium capitalize text-[var(--text-h)]">
          {getMonthYear(selectedDate, localeTag)}
        </h1>

        {/* Progress bars */}
        <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <ProgressBar
            label={t.diary.calories}
            current={mockEaten.calories}
            goal={mockDailyGoal.calories}
            unit={t.diary.kcal}
          />
          <ProgressBar
            label={t.diary.protein}
            current={mockEaten.protein}
            goal={mockDailyGoal.protein}
            unit={t.diary.gram}
          />
          <ProgressBar
            label={t.diary.fat}
            current={mockEaten.fat}
            goal={mockDailyGoal.fat}
            unit={t.diary.gram}
          />
          <ProgressBar
            label={t.diary.carbs}
            current={mockEaten.carbs}
            goal={mockDailyGoal.carbs}
            unit={t.diary.gram}
          />
        </div>

        <div className="mt-8 text-center">
          <h2 className="text-lg font-medium text-[var(--text-h)]">
            {t.diary.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--text)]">
            {t.diary.emptyDescription}
          </p>
        </div>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t.diary.addEntry}
      >
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.diary.mealType}
            </label>
            <div className="grid grid-cols-2 gap-2 rounded-lg bg-[var(--surface)] p-1">
              {MEAL_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setMealType(type)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    mealType === type
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-h)] hover:text-[var(--accent)]'
                  }`}
                >
                  {mealTypeLabels[type]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.diary.productName}
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder={t.diary.productNamePlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              autoFocus
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.diary.weightGrams}
            </label>
            <input
              type="number"
              step="1"
              min="0"
              value={weight}
              onChange={(e) => setWeight(e.target.value ? Number(e.target.value) : '')}
              placeholder={t.diary.weightGramsPlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--text-h)] transition-colors hover:border-[var(--accent)]"
            >
              {t.diary.cancel}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white transition-colors hover:opacity-90"
            >
              {t.diary.save}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}