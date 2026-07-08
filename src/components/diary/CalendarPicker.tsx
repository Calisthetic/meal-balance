import { useEffect, useMemo, useState } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from '../icons/CommonIcons'
import { useTranslation } from '../../i18n/useTranslation'
import {
  addMonths,
  getCalendarDays,
  getMonthYear,
  getWeekdayLabels,
  isSameDay,
  isToday,
  startOfDay,
} from '../../utils/date'

type Props = {
  open: boolean
  selectedDate: Date
  onClose: () => void
  onSelect: (date: Date) => void
}

export function CalendarPicker({ open, selectedDate, onClose, onSelect }: Props) {
  const { t, locale } = useTranslation()
  const localeTag = locale === 'ru' ? 'ru-RU' : 'en-US'
  const [viewMonth, setViewMonth] = useState(startOfDay(selectedDate))

  useEffect(() => {
    if (open) {
      setViewMonth(startOfDay(selectedDate))
    }
  }, [open, selectedDate])

  const weekdayLabels = useMemo(
    () => getWeekdayLabels(localeTag),
    [localeTag],
  )

  const calendarDays = useMemo(
    () => getCalendarDays(viewMonth),
    [viewMonth],
  )

  if (!open) return null

  const handleSelect = (date: Date) => {
    onSelect(date)
    onClose()
  }

  const goToToday = () => {
    const today = startOfDay(new Date())
    onSelect(today)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 sm:items-center"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-[var(--bg)] shadow-[var(--shadow)]"
        role="dialog"
        aria-modal="true"
        aria-label={t.diary.selectDate}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
          <h2 className="text-base font-medium text-[var(--text-h)]">
            {t.diary.selectDate}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.createRecipe.close}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text)] hover:bg-[var(--accent-bg)] hover:text-[var(--text-h)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setViewMonth((m) => addMonths(m, -1))}
              aria-label="Previous month"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-h)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <span className="text-sm font-medium capitalize text-[var(--text-h)]">
              {getMonthYear(viewMonth, localeTag)}
            </span>

            <button
              type="button"
              onClick={() => setViewMonth((m) => addMonths(m, 1))}
              aria-label="Next month"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-h)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 gap-1">
            {weekdayLabels.map((label) => (
              <div
                key={label}
                className="py-1 text-center text-xs font-medium uppercase text-[var(--text)]"
              >
                {label.slice(0, 2)}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} />
              }

              const selected = isSameDay(date, selectedDate)
              const today = isToday(date)

              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => handleSelect(date)}
                  className={`relative flex h-10 items-center justify-center rounded-lg text-sm transition-colors ${
                    selected
                      ? 'bg-[var(--accent)] font-semibold text-white'
                      : today
                        ? 'bg-[var(--accent-bg)] font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
                        : 'text-[var(--text-h)] hover:bg-[var(--surface)]'
                  }`}
                >
                  {date.getDate()}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={goToToday}
            className="mt-4 w-full rounded-lg border border-[var(--border)] py-2.5 text-sm font-medium text-[var(--text-h)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {t.diary.today}
          </button>
        </div>
      </div>
    </div>
  )
}
