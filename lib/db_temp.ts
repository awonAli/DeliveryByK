
import db from './db'

// Types for our data models
export interface Product {
  id: string
  name: string
  nameAr?: string
  description: string
  price: number
  originalPrice?: number
  images: String[]
  category: string
  subcategory?: string
  tags: string[]
  inStock: boolean
  rating?: number
  reviewCount?: number
  sizes?: string[]
  brand?: string
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  subcategories: Subcategory[]
  createdAt: string
  updatedAt: string
}

export interface Subcategory {
  id: string
  name: string
  slug: string
}

export interface GiftItem {
  id: string
  name: string
  price: number
  image?: string
  category: string
  createdAt: string
  updatedAt: string
}

export interface GiftItemCategory {
  id: string
  name: string
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone?: string
  shippingAddress: string
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'refunded'
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  productId: string
  name: string
  quantity: number
  price: number
}

export interface Settings {
  storeName: string
  currency: string
  freeShippingThreshold: number
  defaultShipping: number
}

export interface Database {
  products: Product[]
  categories: Category[]
  giftItems: GiftItem[]
  giftItemCategories: GiftItemCategory[]
  orders: Order[]
  settings: Settings
}




// --- SQLite-based CRUD implementation ---
// Products
export function getAllProducts(): Product[] {
  return db.prepare('SELECT * FROM products').all() as Product[]
}

export function getProductById(id: string): Product | undefined {
  return db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Product | undefined
}

export function getProductsByCategory(category: string): Product[] {
  return db.prepare('SELECT * FROM products WHERE category = ?').all(category) as Product[]
}

export function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
  const now = new Date().toISOString()
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  db.prepare(`INSERT INTO products (id, name, nameAr, description, price, originalPrice, images, category, subcategory, tags, inStock, rating, reviewCount, sizes, brand, createdAt, updatedAt)
    VALUES (@id, @name, @nameAr, @description, @price, @originalPrice, @images, @category, @subcategory, @tags, @inStock, @rating, @reviewCount, @sizes, @brand, @createdAt, @updatedAt)`)
    .run({
      id,
      ...product,
      images: JSON.stringify(product.images),
      tags: JSON.stringify(product.tags),
      sizes: product.sizes ? JSON.stringify(product.sizes) : null,
      createdAt: now,
      updatedAt: now,
    })
  return getProductById(id)!
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const now = new Date().toISOString()
  const fields = Object.keys(updates).filter(k => k !== 'id')
  if (fields.length === 0) return getProductById(id) || null
  const setClause = fields.map(f => `${f} = @${f}`).join(', ')
  // Ensure arrays are stringified for SQLite
  const payload = { ...updates }
  if ('images' in payload && Array.isArray(payload.images)) {
    payload.images = JSON.stringify(payload.images)
  }
  if ('tags' in payload && Array.isArray(payload.tags)) {
    payload.tags = JSON.stringify(payload.tags)
  }
  if ('sizes' in payload && Array.isArray(payload.sizes)) {
    payload.sizes = JSON.stringify(payload.sizes)
  }
  console.log('Updating product with payload:', payload)
  db.prepare(`UPDATE products SET ${setClause}, updatedAt = @updatedAt WHERE id = @id`).run({ ...payload, updatedAt: now, id })
  return getProductById(id) || null
}

export function deleteProduct(id: string): boolean {
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(id)
  return info.changes > 0
}

// Categories
export function getAllCategories(): Category[] {
  return db.prepare('SELECT * FROM categories').all() as Category[]
}

export function getCategoryById(id: string): Category | undefined {
  return db.prepare('SELECT * FROM categories WHERE id = ?').get(id) as Category | undefined
}

export function createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt' | 'subcategories'>): Category {
  const now = new Date().toISOString()
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  db.prepare(`INSERT INTO categories (id, name, slug, description, image, createdAt, updatedAt)
    VALUES (@id, @name, @slug, @description, @image, @createdAt, @updatedAt)`).run({
      id,
      ...category,
      createdAt: now,
      updatedAt: now,
    })
  return getCategoryById(id)!
}

export function updateCategory(id: string, updates: Partial<Category>): Category | null {
  const now = new Date().toISOString()
  const fields = Object.keys(updates).filter(k => k !== 'id')
  if (fields.length === 0) return getCategoryById(id) || null
  const setClause = fields.map(f => `${f} = @${f}`).join(', ')
  db.prepare(`UPDATE categories SET ${setClause}, updatedAt = @updatedAt WHERE id = @id`).run({ ...updates, updatedAt: now, id })
  return getCategoryById(id) || null
}

export function deleteCategory(id: string): boolean {
  const info = db.prepare('DELETE FROM categories WHERE id = ?').run(id)
  return info.changes > 0
}

// Gift Items
export function getAllGiftItems(): GiftItem[] {
  return db.prepare('SELECT * FROM giftItems').all() as GiftItem[]
}

export function getGiftItemById(id: string): GiftItem | undefined {
  return db.prepare('SELECT * FROM giftItems WHERE id = ?').get(id) as GiftItem | undefined
}

export function createGiftItem(item: Omit<GiftItem, 'id' | 'createdAt' | 'updatedAt'>): GiftItem {
  const now = new Date().toISOString()
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  db.prepare(`INSERT INTO giftItems (id, name, price, image, category, createdAt, updatedAt)
    VALUES (@id, @name, @price, @image, @category, @createdAt, @updatedAt)`).run({
      id,
      ...item,
      createdAt: now,
      updatedAt: now,
    })
  return getGiftItemById(id)!
}

export function updateGiftItem(id: string, updates: Partial<GiftItem>): GiftItem | null {
  const now = new Date().toISOString()
  const fields = Object.keys(updates).filter(k => k !== 'id')
  if (fields.length === 0) return getGiftItemById(id) || null
  const setClause = fields.map(f => `${f} = @${f}`).join(', ')
  db.prepare(`UPDATE giftItems SET ${setClause}, updatedAt = @updatedAt WHERE id = @id`).run({ ...updates, updatedAt: now, id })
  return getGiftItemById(id) || null
}

export function deleteGiftItem(id: string): boolean {
  const info = db.prepare('DELETE FROM giftItems WHERE id = ?').run(id)
  return info.changes > 0
}

// Gift Item Categories
export function getGiftItemCategories(): GiftItemCategory[] {
  return db.prepare('SELECT * FROM giftItemCategories').all() as GiftItemCategory[]
}

// Orders
export function getAllOrders(): Order[] {
  return db.prepare('SELECT * FROM orders').all() as Order[]
}

export function getOrderById(id: string): Order | undefined {
  return db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as Order | undefined
}

export function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
  const now = new Date().toISOString()
  const id = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`
  db.prepare(`INSERT INTO orders (id, customerName, customerEmail, customerPhone, shippingAddress, items, subtotal, shipping, total, status, paymentStatus, notes, createdAt, updatedAt)
    VALUES (@id, @customerName, @customerEmail, @customerPhone, @shippingAddress, @items, @subtotal, @shipping, @total, @status, @paymentStatus, @notes, @createdAt, @updatedAt)`).run({
      id,
      ...order,
      items: JSON.stringify(order.items),
      createdAt: now,
      updatedAt: now,
    })
  return getOrderById(id)!
}

export function updateOrder(id: string, updates: Partial<Order>): Order | null {
  const now = new Date().toISOString()
  const fields = Object.keys(updates).filter(k => k !== 'id')
  if (fields.length === 0) return getOrderById(id) || null
  const setClause = fields.map(f => `${f} = @${f}`).join(', ')
  db.prepare(`UPDATE orders SET ${setClause}, updatedAt = @updatedAt WHERE id = @id`).run({ ...updates, updatedAt: now, id })
  return getOrderById(id) || null
}

// Settings (singleton row)
export function getSettings(): Settings {
  return db.prepare('SELECT * FROM settings LIMIT 1').get() as Settings
}

export function updateSettings(updates: Partial<Settings>): Settings {
  const fields = Object.keys(updates)
  if (fields.length === 0) return getSettings()
  const setClause = fields.map(f => `${f} = @${f}`).join(', ')
  db.prepare(`UPDATE settings SET ${setClause}`).run(updates)
  return getSettings()
}

// --- Stats ---
export function getStats() {
  // Total products
  const totalProducts = db.prepare('SELECT COUNT(*) as count FROM products').get().count
  // Total orders
  const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get().count
  // Total revenue (paid orders)
  const totalRevenue = db.prepare("SELECT SUM(total) as sum FROM orders WHERE paymentStatus = 'paid'").get().sum || 0
  // Pending orders
  const pendingOrders = db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'").get().count
  // Out of stock products
  const outOfStock = db.prepare('SELECT COUNT(*) as count FROM products WHERE inStock = 0').get().count
  // Products by category
  const productsByCategory = db.prepare('SELECT category, COUNT(*) as count FROM products GROUP BY category').all()
  // Recent orders (last 5)
  const recentOrders = db.prepare('SELECT * FROM orders ORDER BY createdAt DESC LIMIT 5').all()
  return {
    totalProducts,
    totalOrders,
    totalRevenue,
    pendingOrders,
    outOfStock,
    productsByCategory,
    recentOrders,
  }
}
