import type { Timeframe } from '../types/models'

function toDateAtMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function getTodayIsoDate(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')

  return `${y}-${m}-${d}`
}

export function getTimeframeRange(timeframe: Timeframe, reference = new Date()): { start: Date; end: Date } {
  const ref = toDateAtMidnight(reference)

  if (timeframe === 'day') {
    return { start: ref, end: ref }
  }

  if (timeframe === 'week') {
    const day = ref.getDay()
    const distanceToMonday = day === 0 ? 6 : day - 1
    const start = new Date(ref)
    start.setDate(ref.getDate() - distanceToMonday)

    const end = new Date(start)
    end.setDate(start.getDate() + 6)

    return { start, end }
  }

  const start = new Date(ref.getFullYear(), ref.getMonth(), 1)
  const end = new Date(ref.getFullYear(), ref.getMonth() + 1, 0)

  return { start, end }
}

export function toIsoDateOnly(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')

  return `${y}-${m}-${d}`
}

export function isDateInRange(dateIso: string, start?: string, end?: string): boolean {
  if (!dateIso) return false

  if (start && dateIso < start) return false
  if (end && dateIso > end) return false

  return true
}

export function getTimeframeLabel(timeframe: Timeframe, reference = new Date()): string {
  const { start, end } = getTimeframeRange(timeframe, reference)

  if (timeframe === 'day') {
    return toIsoDateOnly(start)
  }

  return `${toIsoDateOnly(start)} → ${toIsoDateOnly(end)}`
}
