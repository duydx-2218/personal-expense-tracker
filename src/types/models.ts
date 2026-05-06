export type TransactionType = 'income' | 'expense'

export type Timeframe = 'day' | 'week' | 'month'

export interface Category {
  id: string
  name: string
  icon: string
  isSystem?: boolean
}

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  title: string
  categoryId: string
  date: string
  createdAt: string
}

export interface TransactionInput {
  type: TransactionType
  amount: number
  title: string
  categoryId: string
  date: string
}

export interface TransactionFilters {
  search: string
  type: TransactionType | 'all'
  categoryId: string | 'all'
  startDate: string
  endDate: string
}

export interface Summary {
  income: number
  expense: number
  balance: number
}
