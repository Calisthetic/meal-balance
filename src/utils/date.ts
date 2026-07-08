export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return startOfDay(next)
}

export function isSameDay(a: Date, b: Date): boolean {
  return toDateKey(a) === toDateKey(b)
}

export function isToday(date: Date): boolean {
  return isSameDay(date, new Date())
}

export function generateDayRange(center: Date, before: number, after: number): Date[] {
  const days: Date[] = []
  for (let i = -before; i <= after; i++) {
    days.push(addDays(center, i))
  }
  return days
}

export function getWeekdayShort(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date)
}

export function getMonthYear(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getCalendarDays(
  month: Date,
  weekStartsOn: 0 | 1 = 1,
): (Date | null)[] {
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const firstDay = new Date(year, monthIndex, 1)
  const lastDay = new Date(year, monthIndex + 1, 0)

  let startOffset = firstDay.getDay() - weekStartsOn
  if (startOffset < 0) startOffset += 7

  const cells: (Date | null)[] = []

  for (let i = 0; i < startOffset; i++) {
    cells.push(null)
  }

  for (let day = 1; day <= lastDay.getDate(); day++) {
    cells.push(new Date(year, monthIndex, day))
  }

  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  return cells
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1)
}

export function getWeekdayLabels(locale: string, weekStartsOn: 0 | 1 = 1): string[] {
  const labels: string[] = []
  const base = weekStartsOn === 1 ? new Date(2024, 0, 1) : new Date(2023, 11, 31)

  for (let i = 0; i < 7; i++) {
    const date = addDays(base, i)
    labels.push(
      new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date),
    )
  }

  return labels
}
