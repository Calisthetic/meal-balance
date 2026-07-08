import { useEffect, useRef, useState } from 'react'
import { CalendarIcon } from '../icons/NavIcons'
import { CalendarPicker } from './CalendarPicker'
import { useTranslation } from '../../i18n/useTranslation'
import {
  generateDayRange,
  getWeekdayShort,
  isSameDay,
  isToday,
  startOfDay,
  toDateKey,
} from '../../utils/date'

type Props = {
  selectedDate: Date
  onDateChange: (date: Date) => void
}

export function DateStrip({ selectedDate, onDateChange }: Props) {
  const { t, locale } = useTranslation()
  const localeTag = locale === 'ru' ? 'ru-RU' : 'en-US'
  const [calendarOpen, setCalendarOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const dayRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

  const days = generateDayRange(startOfDay(new Date()), 45, 45)

  useEffect(() => {
    const key = toDateKey(selectedDate)
    const el = dayRefs.current.get(key)
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [selectedDate])

  return (
    <>
      <div className="-mx-4 mb-4 flex items-stretch gap-2 px-4">
        <button
          type="button"
          onClick={() => setCalendarOpen(true)}
          aria-label={t.diary.openCalendar}
          className="flex h-[4.25rem] w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-h)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <CalendarIcon className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          className="scrollbar-hide flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1"
        >
          {days.map((day) => {
            const key = toDateKey(day)
            const selected = isSameDay(day, selectedDate)
            const today = isToday(day)
            const weekday = getWeekdayShort(day, localeTag)

            return (
              <button
                key={key}
                ref={(el) => {
                  if (el) dayRefs.current.set(key, el)
                  else dayRefs.current.delete(key)
                }}
                type="button"
                onClick={() => onDateChange(day)}
                className={`flex h-[4.25rem] w-[3.25rem] shrink-0 flex-col items-center justify-center rounded-xl border transition-all ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white shadow-[var(--shadow)]'
                    : today
                      ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--text-h)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-h)] hover:border-[var(--accent)]'
                }`}
              >
                <span
                  className={`text-[11px] uppercase leading-none ${
                    selected ? 'text-white/80' : 'text-[var(--text)]'
                  }`}
                >
                  {weekday.replace('.', '')}
                </span>
                <span className="mt-1 text-lg font-bold leading-none">
                  {day.getDate()}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <CalendarPicker
        open={calendarOpen}
        selectedDate={selectedDate}
        onClose={() => setCalendarOpen(false)}
        onSelect={onDateChange}
      />
    </>
  )
}
