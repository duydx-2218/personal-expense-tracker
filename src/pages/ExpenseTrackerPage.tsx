import { useState } from 'react'
import { CategoryManager } from '../components/categories/CategoryManager'
import { SummaryCards } from '../components/dashboard/SummaryCards'
import { TimeframeTabs } from '../components/dashboard/TimeframeTabs'
import { TransactionModal } from '../components/forms/TransactionModal'
import { TransactionFiltersPanel } from '../components/transactions/TransactionFilters'
import { TransactionTable } from '../components/transactions/TransactionTable'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useExpenseTracker } from '../hooks/useExpenseTracker'
import type { Transaction } from '../types/models'

export function ExpenseTrackerPage() {
  const {
    categories,
    filteredTransactions,
    filters,
    summary,
    timeframe,
    timeframeLabel,
    setTimeframe,
    setFilters,
    resetFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addCategory,
    deleteCategory,
    exportFilteredTransactions,
  } = useExpenseTracker()

  const [isModalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>(undefined)

  function handleOpenAddModal() {
    setEditingTransaction(undefined)
    setModalOpen(true)
  }

  function handleOpenEditModal(transaction: Transaction) {
    setEditingTransaction(transaction)
    setModalOpen(true)
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Expense Tracker</h1>
            <p className="mt-1 text-sm text-slate-600">
              Track income and expenses with category management, filters, and CSV export.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={handleOpenAddModal}>
              Add
            </Button>
            <Button type="button" variant="secondary" onClick={exportFilteredTransactions}>
              Export CSV
            </Button>
          </div>
        </header>

        <Card title="Dashboard" rightSlot={<TimeframeTabs value={timeframe} onChange={setTimeframe} />}>
          <SummaryCards summary={summary} periodLabel={timeframeLabel} />
        </Card>

        <Card title="Transactions">
          <div className="space-y-4">
            <TransactionFiltersPanel
              filters={filters}
              categories={categories}
              onChange={setFilters}
              onReset={resetFilters}
            />
            <TransactionTable
              transactions={filteredTransactions}
              categories={categories}
              onEdit={handleOpenEditModal}
              onDelete={deleteTransaction}
            />
          </div>
        </Card>

        <Card title="Category Management">
          <CategoryManager categories={categories} onAdd={addCategory} onDelete={deleteCategory} />
        </Card>
      </div>

      <TransactionModal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        categories={categories}
        transaction={editingTransaction}
        onSubmit={(payload) => {
          if (editingTransaction) {
            updateTransaction(editingTransaction.id, payload)
            return
          }
          addTransaction(payload)
        }}
      />
    </main>
  )
}
