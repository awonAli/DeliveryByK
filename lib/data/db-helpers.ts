import { 

  getGiftItemsByCategory,
  getGiftItems,
  getGiftItemCategories,
 
  type GiftItem
} from '@/lib/db.gift-items.mysql'

import { type Category, } from '@/lib/db.categories.mysql'

//products
import {
  getAllProducts,
  getProductById,
  type Product
} from '@/lib/db.products.mysql'

// Re-export type
export type { Product ,GiftItem ,Category}
// ✅ Product helpers (NOW ASYNC)

export async function getProductsFromDb(): Promise<Product[]> {
  return await getAllProducts()
}

export async function getProductByIdFromDb(id: string): Promise<Product | null> {
  return await getProductById(id)
}

export async function getProductsByCategoryFromDb(category: string): Promise<Product[]> {
  const products = await getAllProducts()
  return products.filter(p => p.category === category)
}

export async function getFeaturedProductsFromDb(): Promise<Product[]> {
  const products = await getAllProducts()

  return products
    .filter(p => p.tags.includes('bestseller') || (p.rating && p.rating >= 4.8))
    .slice(0, 8)
}

export async function getRelatedProductsFromDb(productId: string, limit = 4): Promise<Product[]> {
  const product = await getProductById(productId)
  if (!product) return []

  const products = await getAllProducts()

  return products
    .filter(p => p.id !== productId && p.category === product.category)
    .slice(0, limit)
}

// Category helpers
export async function getGiftItemsFromDb(): Promise<GiftItem[]> {
  return await getGiftItems()
}

export async function getGiftItemsByCategoryFromDb(category: string): Promise<GiftItem[]> {
  return await getGiftItemsByCategory(category)
}

export async function getGiftItemCategoriesFromDb(): Promise<Array<{ id: string; name: string }>> {
  return await getGiftItemCategories()
}
