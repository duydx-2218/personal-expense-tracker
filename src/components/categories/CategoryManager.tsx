import { type FormEvent, useState } from 'react'
import type { Category } from '../../types/models'
import { Button } from '../ui/Button'

interface CategoryManagerProps {
  categories: Category[]
  onAdd: (name: string, icon: string) => { ok: boolean; message?: string }
  onDelete: (categoryId: string) => void
}

export function CategoryManager({ categories, onAdd, onDelete }: CategoryManagerProps) {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')
  const [error, setError] = useState<string>('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = onAdd(name, icon)
    if (!result.ok) {
      setError(result.message ?? 'Unable to create category.')
      return
    }

    setName('')
    setIcon('')
    setError('')
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 md:grid-cols-3">
        <div>
          <label htmlFor="category-icon" className="mb-1 block text-sm font-medium text-slate-700">
            Icon
          </label>
          <input
            id="category-icon"
            value={icon}
            onChange={(event) => setIcon(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="🍕"
          />
        </div>

        <div>
          <label htmlFor="category-name" className="mb-1 block text-sm font-medium text-slate-700">
            Category name
          </label>
          <input
            id="category-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Travel"
          />
        </div>

        <div className="flex items-end">
          <Button type="submit" className="w-full">
            Create category
          </Button>
        </div>
      </form>

      {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <article
            key={category.id}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
          >
            <p className="text-sm font-medium text-slate-700">
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </p>
            <Button
              type="button"
              variant="ghost"
              disabled={category.isSystem}
              onClick={() => onDelete(category.id)}
              className="px-2 py-1 text-xs"
            >
              Delete
            </Button>
          </article>
        ))}
      </div>
    </div>
  )
}
