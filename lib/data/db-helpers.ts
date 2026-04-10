import { 
  getAllProducts, 
  getProductById, 
  getProductsByCategory, 
  getAllCategories, 
  getCategoryById,
  getAllGiftItems,
  getGiftItemCategories,
  type Product,
  type Category,
  type GiftItem
} from '@/lib/db_temp'

// Re-export types
export type { Product, Category, GiftItem }

// Product helpers
export function getProductsFromDb(): Product[] {
  return getAllProducts()
}

export function getProductByIdFromDb(id: string): Product | undefined {
  return getProductById(id)
}

export function getProductsByCategoryFromDb(category: string): Product[] {
  return getProductsByCategory(category)
}

export function getFeaturedProductsFromDb(): Product[] {
  const products = getAllProducts()
  return products
    .filter(p => p.tags.includes('bestseller') || (p.rating && p.rating >= 4.8))
    .slice(0, 8)
}

export function getRelatedProductsFromDb(productId: string, limit = 4): Product[] {
  const product = getProductById(productId)
  if (!product) return []
  
  const products = getAllProducts()
  return products
    .filter(p => p.id !== productId && p.category === product.category)
    .slice(0, limit)
}

// Category helpers
export function getCategoriesFromDb(): Category[] {
  return getAllCategories()
}

export function getCategoryBySlugFromDb(slug: string): Category | undefined {
  const categories = getAllCategories()
  return categories.find(c => c.slug === slug)
}

export function getCategoryByIdFromDb(id: string): Category | undefined {
  return getCategoryById(id)
}

// Gift item helpers
export function getGiftItemsFromDb(): GiftItem[] {
  return getAllGiftItems()
}

export function getGiftItemsByCategoryFromDb(category: string): GiftItem[] {
  const items = getAllGiftItems()
  return items.filter(item => item.category === category)
}

export function getGiftItemCategoriesFromDb(): Array<{ id: string; name: string }> {
  return getGiftItemCategories()
}
