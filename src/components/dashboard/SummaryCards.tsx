import type { Summary } from '../../types/models'
import { formatCurrency } from '../../utils/format'

interface SummaryCardsProps {
  summary: Summary
  periodLabel: string
}

export function SummaryCards({ summary, periodLabel }: SummaryCardsProps) {
  return (
    <section>
      <p className="mb-3 text-sm text-slate-500">Period: {periodLabel}</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-medium text-emerald-700">Total Income</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-900">{formatCurrency(summary.income)}</p>
        </article>

        <article className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <p className="text-sm font-medium text-rose-700">Total Expense</p>
          <p className="mt-2 text-2xl font-semibold text-rose-900">{formatCurrency(summary.expense)}</p>
        </article>

        <article className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm font-medium text-blue-700">Balance</p>
          <p className="mt-2 text-2xl font-semibold text-blue-900">{formatCurrency(summary.balance)}</p>
        </article>
      </div>
    </section>
  )
}
