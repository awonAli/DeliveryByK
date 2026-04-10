import { Category } from './types'

// Static categories for client-side use - these are stable navigation items
// These can be hardcoded since categories don't change frequently
export const categories: Category[] = [
  {
    id: 'food',
    name: 'Food & Treats',
    slug: 'food',
    description: 'Premium nutrition and delicious treats for your pets',
    image: '/images/categories/food.jpg',
    subcategories: [
      { id: 'dry-food', name: 'Dry Food', slug: 'dry-food' },
      { id: 'wet-food', name: 'Wet Food', slug: 'wet-food' },
      { id: 'treats', name: 'Treats & Snacks', slug: 'treats' },
      { id: 'supplements', name: 'Supplements', slug: 'supplements' },
    ],
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Collars, leashes, beds, and everything in between',
    image: '/images/categories/accessories.jpg',
    subcategories: [
      { id: 'collars-leashes', name: 'Collars & Leashes', slug: 'collars-leashes' },
      { id: 'beds-furniture', name: 'Beds & Furniture', slug: 'beds-furniture' },
      { id: 'bowls-feeders', name: 'Bowls & Feeders', slug: 'bowls-feeders' },
      { id: 'carriers-travel', name: 'Carriers & Travel', slug: 'carriers-travel' },
    ],
  },
  {
    id: 'gifts',
    name: 'Gift Boxes',
    slug: 'gifts',
    description: 'Curated gift sets perfect for pet lovers',
    image: '/images/categories/gifts.jpg',
    subcategories: [
      { id: 'birthday', name: 'Birthday Boxes', slug: 'birthday' },
      { id: 'welcome', name: 'Welcome Home', slug: 'welcome' },
      { id: 'seasonal', name: 'Seasonal Gifts', slug: 'seasonal' },
    ],
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

// Async version that fetches from database (for server components)
export async function getCategoriesFromDb(): Promise<Category[]> {
  if (typeof window !== 'undefined') {
    const res = await fetch('/api/categories')
    return res.json()
  }
  const { getAllCategories } = await import('@/lib/db_temp')
  return getAllCategories() as Category[]
}
