export interface Product {
  id: string
  name: string
  nameAr?: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: 'food' | 'gifts' | 'accessories'
  subcategory?: string
  tags: string[]
  inStock: boolean
  rating?: number
  reviewCount?: number
  sizes?: string[]
  brand?: string
}

export interface GiftItem {
  id: string
  name: string
  price: number
  image: string
  category: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  subcategories?: Subcategory[]
}

export interface Subcategory {
  id: string
  name: string
  slug: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedSize?: string
}

export interface GiftBag {
  id: string
  items: GiftItem[]
  total: number
}

export interface CartGiftBag {
  id: string
  items: GiftItem[]
  total: number
  quantity: number
}
