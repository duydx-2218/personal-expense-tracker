import type { Category } from '../types/models'

export const UNCATEGORIZED_CATEGORY_ID = 'category_uncategorized'

export const DEFAULT_CATEGORIES: Category[] = [
  { id: UNCATEGORIZED_CATEGORY_ID, name: 'Uncategorized', icon: '📦', isSystem: true },
  { id: 'category_salary', name: 'Salary', icon: '💼', isSystem: true },
  { id: 'category_food', name: 'Food', icon: '🍔', isSystem: true },
  { id: 'category_transport', name: 'Transport', icon: '🚌', isSystem: true },
  { id: 'category_shopping', name: 'Shopping', icon: '🛍️', isSystem: true },
]
