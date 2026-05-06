import type { Category, Transaction } from '../types/models'

function escapeCsvValue(value: string): string {
  const escaped = value.replaceAll('"', '""')
  return `"${escaped}"`
}

export function exportTransactionsCsv(transactions: Transaction[], categories: Category[]): void {
  const categoryMap = new Map(categories.map((category) => [category.id, category]))
  const headers = ['id', 'title', 'type', 'amount', 'category', 'date']

  const rows = transactions.map((transaction) => {
    const categoryName = categoryMap.get(transaction.categoryId)?.name ?? 'Uncategorized'

    return [
      escapeCsvValue(transaction.id),
      escapeCsvValue(transaction.title),
      escapeCsvValue(transaction.type),
      escapeCsvValue(String(transaction.amount)),
      escapeCsvValue(categoryName),
      escapeCsvValue(transaction.date),
    ].join(',')
  })

  const csv = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
