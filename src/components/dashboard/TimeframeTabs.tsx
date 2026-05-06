import type { Timeframe } from '../../types/models'

interface TimeframeTabsProps {
  value: Timeframe
  onChange: (value: Timeframe) => void
}

const ITEMS: Array<{ value: Timeframe; label: string }> = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

export function TimeframeTabs({ value, onChange }: TimeframeTabsProps) {
  return (
    <div className="inline-flex rounded-lg bg-slate-100 p-1">
      {ITEMS.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
            value === item.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
