import { GiftItem } from './types'

// Gift item categories - relatively stable, can be hardcoded for client
export const giftItemCategories = [
  { id: 'toys', name: 'Toys' },
  { id: 'treats', name: 'Treats' },
  { id: 'accessories', name: 'Accessories' },
  { id: 'grooming', name: 'Grooming' },
]

// Static gift items for client-side use
// These are used in the gift builder which is a client component
export const giftItems: GiftItem[] = [
  // Toys
  { id: 'gi-1', name: 'Rope Toy', price: 15, image: '/placeholder.svg?height=100&width=100', category: 'toys' },
  { id: 'gi-2', name: 'Squeaky Ball', price: 12, image: '/placeholder.svg?height=100&width=100', category: 'toys' },
  { id: 'gi-3', name: 'Plush Bone', price: 18, image: '/placeholder.svg?height=100&width=100', category: 'toys' },
  { id: 'gi-4', name: 'Fetch Stick', price: 14, image: '/placeholder.svg?height=100&width=100', category: 'toys' },
  // Treats
  { id: 'gi-5', name: 'Training Treats', price: 20, image: '/placeholder.svg?height=100&width=100', category: 'treats' },
  { id: 'gi-6', name: 'Dental Chews', price: 25, image: '/placeholder.svg?height=100&width=100', category: 'treats' },
  { id: 'gi-7', name: 'Natural Biscuits', price: 18, image: '/placeholder.svg?height=100&width=100', category: 'treats' },
  { id: 'gi-8', name: 'Jerky Strips', price: 22, image: '/placeholder.svg?height=100&width=100', category: 'treats' },
  // Accessories
  { id: 'gi-9', name: 'Bandana', price: 15, image: '/placeholder.svg?height=100&width=100', category: 'accessories' },
  { id: 'gi-10', name: 'Bow Tie', price: 12, image: '/placeholder.svg?height=100&width=100', category: 'accessories' },
  { id: 'gi-11', name: 'ID Tag', price: 20, image: '/placeholder.svg?height=100&width=100', category: 'accessories' },
  { id: 'gi-12', name: 'Mini Collar', price: 25, image: '/placeholder.svg?height=100&width=100', category: 'accessories' },
  // Grooming
  { id: 'gi-13', name: 'Mini Brush', price: 18, image: '/placeholder.svg?height=100&width=100', category: 'grooming' },
  { id: 'gi-14', name: 'Paw Balm', price: 22, image: '/placeholder.svg?height=100&width=100', category: 'grooming' },
  { id: 'gi-15', name: 'Pet Shampoo', price: 28, image: '/placeholder.svg?height=100&width=100', category: 'grooming' },
  { id: 'gi-16', name: 'Nail Clipper', price: 16, image: '/placeholder.svg?height=100&width=100', category: 'grooming' },
]

export function getGiftItemsByCategory(categoryId: string): GiftItem[] {
  return giftItems.filter((item) => item.category === categoryId)
}

// Async version that fetches from database (for server components)
export async function getGiftItemsFromDb(): Promise<GiftItem[]> {
  if (typeof window !== 'undefined') {
    const res = await fetch('/api/gift-items')
    return res.json()
  }
  const { getAllGiftItems } = await import('@/lib/db_temp')
  return getAllGiftItems() as GiftItem[]
}

export async function getGiftItemCategoriesFromDb(): Promise<{ id: string; name: string }[]> {
  if (typeof window !== 'undefined') {
    const res = await fetch('/api/gift-items?type=categories')
    return res.json()
  }
  const { getGiftItemCategories } = await import('@/lib/db_temp')
  return getGiftItemCategories()
}
