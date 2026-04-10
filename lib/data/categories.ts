import { Category } from './types'
import { getAllCategories } from '@/lib/db.categories.mysql'

// Fetch once
export async function getCategoriesFromDb(): Promise<Category[]> {
  const res = await fetch('/api/categories', {
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error('Failed to fetch categories')
  }

  return res.json()
}

// Use existing data (DO NOT re-fetch)
export async function getCategoryBySlug(slug: string) {
  const categories = await getAllCategories()
  return categories.find(c => c.slug === slug)
}

export function getCategoryById(
  categories: Category[],
  id: string
): Category | undefined {
  return categories.find((c) => c.id === id)
}