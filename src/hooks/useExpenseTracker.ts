import { useEffect, useMemo, useState } from 'react'
import { exportTransactionsCsv } from '../services/csvExportService'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../services/localStorageService'
import type { Category, Summary, Timeframe, Transaction, TransactionFilters, TransactionInput } from '../types/models'
import { getTimeframeLabel, getTimeframeRange, isDateInRange, toIsoDateOnly } from '../utils/date'
import { DEFAULT_CATEGORIES, UNCATEGORIZED_CATEGORY_ID } from '../utils/defaultData'
import { createId } from '../utils/id'

const INITIAL_FILTERS: TransactionFilters = {
  search: '',
  type: 'all',
  categoryId: 'all',
  startDate: '',
  endDate: '',
}

function calculateSummary(transactions: Transaction[]): Summary {
  return transactions.reduce<Summary>(
    (acc, transaction) => {
      if (transaction.type === 'income') {
        acc.income += transaction.amount
      } else {
        acc.expense += transaction.amount
      }
      acc.balance = acc.income - acc.expense
      return acc
    },
    { income: 0, expense: 0, balance: 0 },
  )
}

const DEFAULT_CATEGORY_ICON = '🏷️'

export function useExpenseTracker() {
  const [categories, setCategories] = useState<Category[]>(() =>
    loadFromStorage<Category[]>(STORAGE_KEYS.categories, DEFAULT_CATEGORIES),
  )
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadFromStorage<Transaction[]>(STORAGE_KEYS.transactions, []),
  )
  const [filters, setFilters] = useState<TransactionFilters>(INITIAL_FILTERS)
  const [timeframe, setTimeframe] = useState<Timeframe>('month')

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.categories, categories)
  }, [categories])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.transactions, transactions)
  }, [transactions])

  const categoryById = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  )

  const filteredTransactions = useMemo(() => {
    const search = filters.search.trim().toLowerCase()

    return transactions
      .filter((transaction) => {
        if (search && !transaction.title.toLowerCase().includes(search)) return false
        if (filters.type !== 'all' && transaction.type !== filters.type) return false
        if (filters.categoryId !== 'all' && transaction.categoryId !== filters.categoryId) return false

        return isDateInRange(transaction.date, filters.startDate || undefined, filters.endDate || undefined)
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
  }, [filters, transactions])

  const timeframeTransactions = useMemo(() => {
    const todayIso = toIsoDateOnly(new Date())
    const { start, end } = getTimeframeRange(timeframe)

    return transactions.filter((transaction) =>
      isDateInRange(transaction.date, toIsoDateOnly(start), toIsoDateOnly(end)) && transaction.date <= todayIso,
    )
  }, [timeframe, transactions])

  const summary = useMemo(() => calculateSummary(timeframeTransactions), [timeframeTransactions])
  const timeframeLabel = useMemo(() => getTimeframeLabel(timeframe), [timeframe])

  function addTransaction(input: TransactionInput): void {
    const item: Transaction = {
      id: createId('transaction'),
      ...input,
      createdAt: new Date().toISOString(),
    }

    setTransactions((prev) => [...prev, item])
  }

  function updateTransaction(transactionId: string, input: TransactionInput): void {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === transactionId
          ? {
              ...transaction,
              ...input,
            }
          : transaction,
      ),
    )
  }

  function deleteTransaction(transactionId: string): void {
    setTransactions((prev) => prev.filter((transaction) => transaction.id !== transactionId))
  }

  function addCategory(name: string, icon: string): { ok: boolean; message?: string } {
    const normalizedName = name.trim()
    const normalizedIcon = icon.trim()

    if (!normalizedName) {
      return { ok: false, message: 'Category name is required.' }
    }

    const exists = categories.some(
      (category) => category.name.trim().toLowerCase() === normalizedName.toLowerCase(),
    )

    if (exists) {
      return { ok: false, message: 'Category already exists.' }
    }

    const newCategory: Category = {
      id: createId('category'),
      name: normalizedName,
      icon: normalizedIcon || DEFAULT_CATEGORY_ICON,
      isSystem: false,
    }

    setCategories((prev) => [...prev, newCategory])
    return { ok: true }
  }

  function deleteCategory(categoryId: string): void {
    const category = categoryById.get(categoryId)
    if (!category || category.isSystem) return

    setCategories((prev) => prev.filter((item) => item.id !== categoryId))
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.categoryId === categoryId
          ? { ...transaction, categoryId: UNCATEGORIZED_CATEGORY_ID }
          : transaction,
      ),
    )
  }

  function resetFilters(): void {
    setFilters(INITIAL_FILTERS)
  }

  function exportFilteredTransactions(): void {
    exportTransactionsCsv(filteredTransactions, categories)
  }

  return {
    categories,
    transactions,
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
    categoryById,
  }
}
