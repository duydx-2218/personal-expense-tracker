import { type FormEvent, useEffect, useState } from 'react'
import type { Category, Transaction, TransactionInput, TransactionType } from '../../types/models'
import { getTodayIsoDate } from '../../utils/date'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

interface TransactionModalProps {
  open: boolean
  categories: Category[]
  transaction?: Transaction
  onClose: () => void
  onSubmit: (payload: TransactionInput) => void
}

interface FormState {
  title: string
  amount: string
  type: TransactionType
  categoryId: string
  date: string
}

function toFormState(transaction: Transaction | undefined, categories: Category[]): FormState {
  return {
    title: transaction?.title ?? '',
    amount: transaction ? String(transaction.amount) : '',
    type: transaction?.type ?? 'expense',
    categoryId: transaction?.categoryId ?? categories[0]?.id ?? '',
    date: transaction?.date ?? getTodayIsoDate(),
  }
}

export function TransactionModal({
  open,
  categories,
  transaction,
  onClose,
  onSubmit,
}: TransactionModalProps) {
  const [state, setState] = useState<FormState>(() => toFormState(transaction, categories))
  const [error, setError] = useState<string>('')

  useEffect(() => {
    if (open) {
      setState(toFormState(transaction, categories))
      setError('')
    }
  }, [open, transaction, categories])

  function handleChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const title = state.title.trim()
    const amount = Number(state.amount)

    if (!title) {
      setError('Title is required.')
      return
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Amount must be greater than 0.')
      return
    }

    if (!state.categoryId) {
      setError('Please select a category.')
      return
    }

    if (!state.date) {
      setError('Please select a date.')
      return
    }

    onSubmit({
      title,
      amount,
      type: state.type,
      categoryId: state.categoryId,
      date: state.date,
    })

    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={transaction ? 'Edit transaction' : 'Add transaction'}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="transaction-title">
            Title / Description
          </label>
          <input
            id="transaction-title"
            value={state.title}
            onChange={(event) => handleChange('title', event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Groceries, Salary, Rent..."
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="transaction-amount">
              Amount
            </label>
            <input
              id="transaction-amount"
              type="number"
              min="0"
              step="0.01"
              value={state.amount}
              onChange={(event) => handleChange('amount', event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="transaction-date">
              Date
            </label>
            <input
              id="transaction-date"
              type="date"
              value={state.date}
              onChange={(event) => handleChange('date', event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="transaction-type">
              Type
            </label>
            <select
              id="transaction-type"
              value={state.type}
              onChange={(event) => handleChange('type', event.target.value as TransactionType)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="transaction-category">
              Category
            </label>
            <select
              id="transaction-category"
              value={state.categoryId}
              onChange={(event) => handleChange('categoryId', event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{transaction ? 'Save changes' : 'Add transaction'}</Button>
        </div>
      </form>
    </Modal>
  )
}
