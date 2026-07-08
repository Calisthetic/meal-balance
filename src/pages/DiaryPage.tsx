import { useState } from 'react'
import { PlusIcon } from '../components/icons/CommonIcons'
import { DateStrip } from '../components/diary/DateStrip'
import { useTranslation } from '../i18n/useTranslation'
import { getMonthYear, startOfDay } from '../utils/date'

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
            label="Калории"
            current={mockEaten.calories}
            goal={mockDailyGoal.calories}
            unit="ккал"
          />
          <ProgressBar
            label="Белки"
            current={mockEaten.protein}
            goal={mockDailyGoal.protein}
            unit="г"
          />
          <ProgressBar
            label="Жиры"
            current={mockEaten.fat}
            goal={mockDailyGoal.fat}
            unit="г"
          />
          <ProgressBar
            label="Углеводы"
            current={mockEaten.carbs}
            goal={mockDailyGoal.carbs}
            unit="г"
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

      <div className="fixed right-0 left-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 pointer-events-none">
        <div className="mx-auto max-w-lg flex justify-end pr-4">
          <button
            type="button"
            aria-label={t.diary.addEntry}
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <PlusIcon className="h-7 w-7" />
          </button>
        </div>
      </div>
    </>
  )
}
