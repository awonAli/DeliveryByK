import { Product } from './types'

// Static empty array for client components
// Client components should use API routes or receive data as props
export const products: Product[] = []

// These functions fetch from API and work in both client and server
export async function getProducts(): Promise<Product[]> {
  const baseUrl = typeof window === 'undefined' 
    ? process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    : ''
  const res = await fetch(`${baseUrl}/api/products`, { cache: 'no-store' })
  return res.json()
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const baseUrl = typeof window === 'undefined' 
    ? process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    : ''
  const res = await fetch(`${baseUrl}/api/products/${id}`, { cache: 'no-store' })
  if (!res.ok) return undefined
  return res.json()
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const baseUrl = typeof window === 'undefined' 
    ? process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    : ''
  const res = await fetch(`${baseUrl}/api/products?category=${category}`, { cache: 'no-store' })
  return res.json()
}

export async function getProductsBySubcategory(category: string, subcategory: string): Promise<Product[]> {
  const baseUrl = typeof window === 'undefined' 
    ? process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    : ''
  const res = await fetch(`${baseUrl}/api/products?category=${category}&subcategory=${subcategory}`, { cache: 'no-store' })
  return res.json()
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const baseUrl = typeof window === 'undefined' 
    ? process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    : ''
  const res = await fetch(`${baseUrl}/api/products?featured=true`, { cache: 'no-store' })
  return res.json()
}

export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  const baseUrl = typeof window === 'undefined' 
    ? process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    : ''
  const res = await fetch(`${baseUrl}/api/products?related=${productId}&limit=${limit}`, { cache: 'no-store' })
  return res.json()
}
