import type { Category, TransactionFilters } from '../../types/models'
import { Button } from '../ui/Button'

interface TransactionFiltersProps {
  filters: TransactionFilters
  categories: Category[]
  onChange: (filters: TransactionFilters) => void
  onReset: () => void
}

export function TransactionFiltersPanel({
  filters,
  categories,
  onChange,
  onReset,
}: TransactionFiltersProps) {
  function patch(next: Partial<TransactionFilters>) {
    onChange({ ...filters, ...next })
  }

  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="filter-search">
          Search title
        </label>
        <input
          id="filter-search"
          value={filters.search}
          onChange={(event) => patch({ search: event.target.value })}
          placeholder="Search transactions"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="filter-type">
          Type
        </label>
        <select
          id="filter-type"
          value={filters.type}
          onChange={(event) => patch({ type: event.target.value as TransactionFilters['type'] })}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="filter-category">
          Category
        </label>
        <select
          id="filter-category"
          value={filters.categoryId}
          onChange={(event) => patch({ categoryId: event.target.value })}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="all">All</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.icon} {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-end">
        <Button type="button" variant="secondary" className="w-full" onClick={onReset}>
          Reset
        </Button>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="filter-start">
          Start date
        </label>
        <input
          id="filter-start"
          type="date"
          value={filters.startDate}
          onChange={(event) => patch({ startDate: event.target.value })}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="filter-end">
          End date
        </label>
        <input
          id="filter-end"
          type="date"
          value={filters.endDate}
          onChange={(event) => patch({ endDate: event.target.value })}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
    </div>
  )
}
