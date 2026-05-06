import type { Category, Transaction } from '../../types/models'
import { formatCurrency, formatDate } from '../../utils/format'
import { Button } from '../ui/Button'

interface TransactionTableProps {
  transactions: Transaction[]
  categories: Category[]
  onEdit: (transaction: Transaction) => void
  onDelete: (transactionId: string) => void
}

export function TransactionTable({ transactions, categories, onEdit, onDelete }: TransactionTableProps) {
  const categoryMap = new Map(categories.map((category) => [category.id, category]))

  if (transactions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
        No transactions found for the current filters.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Title</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Type</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Category</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Date</th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Amount</th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {transactions.map((transaction) => {
            const category = categoryMap.get(transaction.categoryId)
            return (
              <tr key={transaction.id}>
                <td className="px-4 py-3 text-sm font-medium text-slate-800">{transaction.title}</td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                      transaction.type === 'income'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {transaction.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-700">
                  {category ? `${category.icon} ${category.name}` : '📦 Uncategorized'}
                </td>
                <td className="px-4 py-3 text-sm text-slate-600">{formatDate(transaction.date)}</td>
                <td
                  className={`px-4 py-3 text-right text-sm font-semibold ${
                    transaction.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </td>
                <td className="px-4 py-3 text-right text-sm">
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="secondary" className="px-3 py-1" onClick={() => onEdit(transaction)}>
                      Edit
                    </Button>
                    <Button type="button" variant="danger" className="px-3 py-1" onClick={() => onDelete(transaction.id)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
