import fs from 'fs'
import path from 'path'

// Types for our data models
export interface Product {
  id: string
  name: string
  nameAr?: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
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

// In-memory cache
let dbCache: Database | null = null
const dbPath = path.join(process.cwd(), 'data', 'db.json')

function ensureDataDir() {
  const dataDir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

function getDefaultData(): Database {
  const now = new Date().toISOString()
  
  return {
    products: [
      { id: 'biryani-chicken', name: 'Chicken Biryani Box', description: 'Aromatic basmati rice layered with tender chicken, infused with traditional spices. Serves 2-3 people.', price: 65, originalPrice: 75, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'indian-pakistani', tags: ['bestseller', 'spicy', 'halal'], inStock: true, rating: 4.8, reviewCount: 124, createdAt: now, updatedAt: now },
      { id: 'biryani-mutton', name: 'Mutton Biryani Box', description: 'Premium mutton biryani with saffron-infused rice and slow-cooked tender meat. Serves 2-3 people.', price: 85, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'indian-pakistani', tags: ['premium', 'spicy', 'halal'], inStock: true, rating: 4.9, reviewCount: 89, createdAt: now, updatedAt: now },
      { id: 'kebab-platter', name: 'Mixed Kebab Platter', description: 'Assortment of seekh kebab, shami kebab, and chicken tikka. Served with mint chutney and naan.', price: 95, originalPrice: 110, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'indian-pakistani', tags: ['party', 'halal'], inStock: true, rating: 4.7, reviewCount: 67, createdAt: now, updatedAt: now },
      { id: 'samosa-dozen', name: 'Samosa Box (12 pcs)', description: 'Crispy golden samosas filled with spiced potatoes and peas. Perfect party snack.', price: 35, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'snacks', tags: ['vegetarian', 'snack'], inStock: true, rating: 4.6, reviewCount: 156, createdAt: now, updatedAt: now },
      { id: 'pakora-mix', name: 'Mixed Pakora Box', description: 'Crispy vegetable fritters including onion bhaji, potato pakora, and spinach pakora.', price: 30, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'snacks', tags: ['vegetarian', 'snack'], inStock: true, rating: 4.5, reviewCount: 98, createdAt: now, updatedAt: now },
      { id: 'gulab-jamun', name: 'Gulab Jamun (12 pcs)', description: 'Soft, melt-in-mouth milk dumplings soaked in rose-flavored sugar syrup.', price: 45, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'sweets', tags: ['dessert', 'vegetarian'], inStock: true, rating: 4.9, reviewCount: 203, createdAt: now, updatedAt: now },
      { id: 'jalebi-fresh', name: 'Fresh Jalebi (500g)', description: 'Crispy, syrup-soaked spiral sweets made fresh daily. Best served warm.', price: 35, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'sweets', tags: ['dessert', 'vegetarian', 'fresh'], inStock: true, rating: 4.7, reviewCount: 145, createdAt: now, updatedAt: now },
      { id: 'barfi-assorted', name: 'Assorted Barfi Box', description: 'Premium selection of kaju barfi, pista barfi, and coconut barfi. Gift-ready packaging.', price: 75, originalPrice: 85, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'sweets', tags: ['dessert', 'vegetarian', 'gift'], inStock: true, rating: 4.8, reviewCount: 112, createdAt: now, updatedAt: now },
      { id: 'mithai-box', name: 'Premium Mithai Box', description: 'Luxurious assortment of traditional sweets including ladoo, peda, and halwa.', price: 120, images: ['/placeholder.svg?height=400&width=400'], category: 'food', subcategory: 'sweets', tags: ['dessert', 'vegetarian', 'premium', 'gift'], inStock: true, rating: 4.9, reviewCount: 78, createdAt: now, updatedAt: now },
      { id: 'gift-set-luxury', name: 'Luxury Gift Set', description: 'Premium gift box featuring artisan chocolates, scented candle, and silk scarf.', price: 350, originalPrice: 420, images: ['/placeholder.svg?height=400&width=400'], category: 'gifts', subcategory: 'ready-sets', tags: ['luxury', 'bestseller'], inStock: true, rating: 4.9, reviewCount: 56, createdAt: now, updatedAt: now },
      { id: 'gift-set-spa', name: 'Spa & Wellness Set', description: 'Relaxation gift box with bath bombs, body lotion, and aromatherapy oils.', price: 220, images: ['/placeholder.svg?height=400&width=400'], category: 'gifts', subcategory: 'ready-sets', tags: ['wellness', 'relaxation'], inStock: true, rating: 4.7, reviewCount: 43, createdAt: now, updatedAt: now },
      { id: 'gift-set-gourmet', name: 'Gourmet Food Basket', description: 'Curated selection of premium dates, honey, nuts, and artisan chocolates.', price: 280, images: ['/placeholder.svg?height=400&width=400'], category: 'gifts', subcategory: 'ready-sets', tags: ['gourmet', 'food'], inStock: true, rating: 4.8, reviewCount: 67, createdAt: now, updatedAt: now },
      { id: 'gift-set-eid', name: 'Eid Celebration Box', description: 'Festive gift box with traditional sweets, attar, and decorative items.', price: 195, images: ['/placeholder.svg?height=400&width=400'], category: 'gifts', subcategory: 'ready-sets', tags: ['eid', 'festive', 'traditional'], inStock: true, rating: 4.9, reviewCount: 89, createdAt: now, updatedAt: now },
      { id: 'perfume-oud-royal', name: 'Oud Royal EDP', description: 'Rich, luxurious oud fragrance with notes of rose, saffron, and sandalwood. Long-lasting.', price: 320, originalPrice: 380, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'perfumes', tags: ['luxury', 'oud', 'unisex'], inStock: true, rating: 4.9, reviewCount: 134, sizes: ['50ml', '100ml'], brand: 'Arabian Essence', createdAt: now, updatedAt: now },
      { id: 'perfume-musk-white', name: 'White Musk Intense', description: 'Clean, fresh musk with floral undertones. Perfect for daily wear.', price: 180, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'perfumes', tags: ['fresh', 'musk', 'unisex'], inStock: true, rating: 4.6, reviewCount: 98, sizes: ['50ml', '100ml'], brand: 'Arabian Essence', createdAt: now, updatedAt: now },
      { id: 'perfume-amber', name: 'Golden Amber', description: 'Warm, sensual amber fragrance with vanilla and spice notes.', price: 245, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'perfumes', tags: ['warm', 'amber', 'evening'], inStock: true, rating: 4.8, reviewCount: 76, sizes: ['50ml', '100ml'], brand: 'Scent House', createdAt: now, updatedAt: now },
      { id: 'attar-rose', name: 'Pure Rose Attar', description: 'Traditional concentrated rose oil. Alcohol-free, long-lasting.', price: 150, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'perfumes', tags: ['traditional', 'attar', 'alcohol-free'], inStock: true, rating: 4.9, reviewCount: 167, sizes: ['6ml', '12ml'], brand: 'Heritage Attars', createdAt: now, updatedAt: now },
      { id: 'honey-sidr', name: 'Sidr Honey (Yemen)', description: 'Premium Yemeni Sidr honey, known for its medicinal properties and rich flavor.', price: 280, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'honey', tags: ['premium', 'medicinal', 'yemeni'], inStock: true, rating: 4.9, reviewCount: 89, sizes: ['250g', '500g', '1kg'], createdAt: now, updatedAt: now },
      { id: 'honey-manuka', name: 'Manuka Honey UMF 15+', description: 'Authentic New Zealand Manuka honey with verified UMF rating.', price: 220, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'honey', tags: ['premium', 'medicinal', 'imported'], inStock: true, rating: 4.8, reviewCount: 112, sizes: ['250g', '500g'], createdAt: now, updatedAt: now },
      { id: 'honey-black-seed', name: 'Black Seed Honey', description: 'Natural honey infused with black seed (nigella sativa). Immune-boosting blend.', price: 95, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'honey', tags: ['natural', 'wellness'], inStock: true, rating: 4.7, reviewCount: 145, sizes: ['250g', '500g'], createdAt: now, updatedAt: now },
      { id: 'honey-acacia', name: 'Pure Acacia Honey', description: 'Light, delicate acacia honey. Perfect for tea and everyday use.', price: 65, images: ['/placeholder.svg?height=400&width=400'], category: 'accessories', subcategory: 'honey', tags: ['natural', 'mild'], inStock: true, rating: 4.6, reviewCount: 78, sizes: ['500g', '1kg'], createdAt: now, updatedAt: now },
    ],
    categories: [
      { id: 'food', name: 'Food', slug: 'food', description: 'Authentic Indian & Pakistani cuisine delivered fresh to your door', image: '/placeholder.svg?height=400&width=400', subcategories: [
        { id: 'indian-pakistani', name: 'Indian & Pakistani', slug: 'indian-pakistani' },
        { id: 'sweets', name: 'Sweets & Desserts', slug: 'sweets' },
        { id: 'snacks', name: 'Snacks', slug: 'snacks' },
      ], createdAt: now, updatedAt: now },
      { id: 'gifts', name: 'Gifts', slug: 'gifts', description: 'Curated gift sets and customizable gift bags for every occasion', image: '/placeholder.svg?height=400&width=400', subcategories: [
        { id: 'ready-sets', name: 'Ready Gift Sets', slug: 'ready-sets' },
        { id: 'custom', name: 'Build Your Own', slug: 'custom' },
      ], createdAt: now, updatedAt: now },
      { id: 'accessories', name: 'Accessories', slug: 'accessories', description: 'Premium perfumes, natural honey, and lifestyle essentials', image: '/placeholder.svg?height=400&width=400', subcategories: [
        { id: 'perfumes', name: 'Perfumes', slug: 'perfumes' },
        { id: 'honey', name: 'Honey', slug: 'honey' },
        { id: 'lifestyle', name: 'Lifestyle', slug: 'lifestyle' },
      ], createdAt: now, updatedAt: now },
    ],
    giftItems: [
      { id: 'choc-truffle-box', name: 'Truffle Box (6pc)', price: 45, image: '/placeholder.svg?height=200&width=200', category: 'chocolates', createdAt: now, updatedAt: now },
      { id: 'choc-pralines', name: 'Belgian Pralines', price: 55, image: '/placeholder.svg?height=200&width=200', category: 'chocolates', createdAt: now, updatedAt: now },
      { id: 'choc-dates', name: 'Chocolate Dates', price: 40, image: '/placeholder.svg?height=200&width=200', category: 'chocolates', createdAt: now, updatedAt: now },
      { id: 'candle-vanilla', name: 'Vanilla Candle', price: 35, image: '/placeholder.svg?height=200&width=200', category: 'candles', createdAt: now, updatedAt: now },
      { id: 'candle-oud', name: 'Oud Candle', price: 50, image: '/placeholder.svg?height=200&width=200', category: 'candles', createdAt: now, updatedAt: now },
      { id: 'candle-rose', name: 'Rose Candle', price: 38, image: '/placeholder.svg?height=200&width=200', category: 'candles', createdAt: now, updatedAt: now },
      { id: 'skin-hand-cream', name: 'Luxury Hand Cream', price: 28, image: '/placeholder.svg?height=200&width=200', category: 'skincare', createdAt: now, updatedAt: now },
      { id: 'skin-lip-balm', name: 'Organic Lip Balm Set', price: 22, image: '/placeholder.svg?height=200&width=200', category: 'skincare', createdAt: now, updatedAt: now },
      { id: 'skin-face-mask', name: 'Sheet Mask Pack (5)', price: 35, image: '/placeholder.svg?height=200&width=200', category: 'skincare', createdAt: now, updatedAt: now },
      { id: 'skin-body-butter', name: 'Shea Body Butter', price: 42, image: '/placeholder.svg?height=200&width=200', category: 'skincare', createdAt: now, updatedAt: now },
      { id: 'acc-silk-scarf', name: 'Silk Scarf', price: 85, image: '/placeholder.svg?height=200&width=200', category: 'accessories', createdAt: now, updatedAt: now },
      { id: 'acc-keychain', name: 'Luxury Keychain', price: 25, image: '/placeholder.svg?height=200&width=200', category: 'accessories', createdAt: now, updatedAt: now },
      { id: 'acc-wallet', name: 'Card Wallet', price: 65, image: '/placeholder.svg?height=200&width=200', category: 'accessories', createdAt: now, updatedAt: now },
      { id: 'food-dates-premium', name: 'Premium Dates Box', price: 48, image: '/placeholder.svg?height=200&width=200', category: 'food', createdAt: now, updatedAt: now },
      { id: 'food-nuts-mix', name: 'Mixed Nuts Jar', price: 38, image: '/placeholder.svg?height=200&width=200', category: 'food', createdAt: now, updatedAt: now },
      { id: 'food-tea-set', name: 'Artisan Tea Collection', price: 55, image: '/placeholder.svg?height=200&width=200', category: 'food', createdAt: now, updatedAt: now },
      { id: 'food-honey-mini', name: 'Mini Honey Jar', price: 28, image: '/placeholder.svg?height=200&width=200', category: 'food', createdAt: now, updatedAt: now },
      { id: 'bath-bomb-set', name: 'Bath Bomb Set (4)', price: 32, image: '/placeholder.svg?height=200&width=200', category: 'bath', createdAt: now, updatedAt: now },
      { id: 'bath-soap-luxury', name: 'Luxury Soap Bar', price: 18, image: '/placeholder.svg?height=200&width=200', category: 'bath', createdAt: now, updatedAt: now },
      { id: 'bath-oil', name: 'Massage Oil', price: 45, image: '/placeholder.svg?height=200&width=200', category: 'bath', createdAt: now, updatedAt: now },
    ],
    giftItemCategories: [
      { id: 'chocolates', name: 'Chocolates' },
      { id: 'candles', name: 'Candles' },
      { id: 'skincare', name: 'Skincare' },
      { id: 'accessories', name: 'Accessories' },
      { id: 'food', name: 'Food & Treats' },
      { id: 'bath', name: 'Bath & Body' },
    ],
    orders: [
      { id: 'ORD-001', customerName: 'Ahmed Khan', customerEmail: 'ahmed@example.com', customerPhone: '+971501234567', shippingAddress: '123 Dubai Marina, Dubai, UAE', items: [{ productId: 'biryani-chicken', name: 'Chicken Biryani Box', quantity: 2, price: 65 }], subtotal: 130, shipping: 15, total: 145, status: 'delivered', paymentStatus: 'paid', createdAt: '2024-01-15T10:30:00Z', updatedAt: '2024-01-15T10:30:00Z' },
      { id: 'ORD-002', customerName: 'Fatima Ali', customerEmail: 'fatima@example.com', customerPhone: '+971502345678', shippingAddress: '456 JLT, Dubai, UAE', items: [{ productId: 'gift-set-luxury', name: 'Luxury Gift Set', quantity: 1, price: 350 }], subtotal: 350, shipping: 0, total: 350, status: 'processing', paymentStatus: 'paid', createdAt: '2024-01-16T14:20:00Z', updatedAt: '2024-01-16T14:20:00Z' },
      { id: 'ORD-003', customerName: 'Omar Hassan', customerEmail: 'omar@example.com', customerPhone: '+971503456789', shippingAddress: '789 Downtown, Dubai, UAE', items: [{ productId: 'perfume-oud-royal', name: 'Oud Royal EDP', quantity: 1, price: 320 }, { productId: 'honey-sidr', name: 'Sidr Honey (Yemen)', quantity: 1, price: 280 }], subtotal: 600, shipping: 0, total: 600, status: 'pending', paymentStatus: 'pending', createdAt: '2024-01-17T09:15:00Z', updatedAt: '2024-01-17T09:15:00Z' },
    ],
    settings: {
      storeName: 'Hadiya Store',
      currency: 'AED',
      freeShippingThreshold: 200,
      defaultShipping: 15,
    }
  }
}

export function getDb(): Database {
  if (dbCache) {
    return dbCache
  }

  ensureDataDir()

  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf-8')
      dbCache = JSON.parse(data)
      return dbCache!
    }
  } catch {
    // If file read fails, use default data
  }

  // Initialize with default data
  dbCache = getDefaultData()
  saveDb(dbCache)
  return dbCache
}

export function saveDb(data: Database): void {
  ensureDataDir()
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2))
  dbCache = data
}

// Helper functions for CRUD operations
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Products
export function getAllProducts(): Product[] {
  return getDb().products
}

export function getProductById(id: string): Product | undefined {
  return getDb().products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return getDb().products.filter(p => p.category === category)
}

export function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
  const db = getDb()
  const now = new Date().toISOString()
  const newProduct: Product = {
    ...product,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }
  db.products.push(newProduct)
  saveDb(db)
  return newProduct
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const db = getDb()
  const index = db.products.findIndex(p => p.id === id)
  if (index === -1) return null
  
  db.products[index] = {
    ...db.products[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveDb(db)
  return db.products[index]
}

export function deleteProduct(id: string): boolean {
  const db = getDb()
  const index = db.products.findIndex(p => p.id === id)
  if (index === -1) return false
  
  db.products.splice(index, 1)
  saveDb(db)
  return true
}

// Categories
export function getAllCategories(): Category[] {
  return getDb().categories
}

export function getCategoryById(id: string): Category | undefined {
  return getDb().categories.find(c => c.id === id)
}

export function createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt' | 'subcategories'>): Category {
  const db = getDb()
  const now = new Date().toISOString()
  const newCategory: Category = {
    ...category,
    id: generateId(),
    subcategories: [],
    createdAt: now,
    updatedAt: now,
  }
  db.categories.push(newCategory)
  saveDb(db)
  return newCategory
}

export function updateCategory(id: string, updates: Partial<Category>): Category | null {
  const db = getDb()
  const index = db.categories.findIndex(c => c.id === id)
  if (index === -1) return null
  
  db.categories[index] = {
    ...db.categories[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveDb(db)
  return db.categories[index]
}

export function deleteCategory(id: string): boolean {
  const db = getDb()
  const index = db.categories.findIndex(c => c.id === id)
  if (index === -1) return false
  
  db.categories.splice(index, 1)
  saveDb(db)
  return true
}

// Gift Items
export function getAllGiftItems(): GiftItem[] {
  return getDb().giftItems
}

export function getGiftItemById(id: string): GiftItem | undefined {
  return getDb().giftItems.find(g => g.id === id)
}

export function createGiftItem(item: Omit<GiftItem, 'id' | 'createdAt' | 'updatedAt'>): GiftItem {
  const db = getDb()
  const now = new Date().toISOString()
  const newItem: GiftItem = {
    ...item,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }
  db.giftItems.push(newItem)
  saveDb(db)
  return newItem
}

export function updateGiftItem(id: string, updates: Partial<GiftItem>): GiftItem | null {
  const db = getDb()
  const index = db.giftItems.findIndex(g => g.id === id)
  if (index === -1) return null
  
  db.giftItems[index] = {
    ...db.giftItems[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveDb(db)
  return db.giftItems[index]
}

export function deleteGiftItem(id: string): boolean {
  const db = getDb()
  const index = db.giftItems.findIndex(g => g.id === id)
  if (index === -1) return false
  
  db.giftItems.splice(index, 1)
  saveDb(db)
  return true
}

export function getGiftItemCategories(): GiftItemCategory[] {
  return getDb().giftItemCategories
}

// Orders
export function getAllOrders(): Order[] {
  return getDb().orders
}

export function getOrderById(id: string): Order | undefined {
  return getDb().orders.find(o => o.id === id)
}

export function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
  const db = getDb()
  const now = new Date().toISOString()
  const orderCount = db.orders.length + 1
  const newOrder: Order = {
    ...order,
    id: `ORD-${String(orderCount).padStart(3, '0')}`,
    createdAt: now,
    updatedAt: now,
  }
  db.orders.push(newOrder)
  saveDb(db)
  return newOrder
}

export function updateOrder(id: string, updates: Partial<Order>): Order | null {
  const db = getDb()
  const index = db.orders.findIndex(o => o.id === id)
  if (index === -1) return null
  
  db.orders[index] = {
    ...db.orders[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveDb(db)
  return db.orders[index]
}

// Settings
export function getSettings(): Settings {
  return getDb().settings
}

export function updateSettings(updates: Partial<Settings>): Settings {
  const db = getDb()
  db.settings = { ...db.settings, ...updates }
  saveDb(db)
  return db.settings
}

// Stats
export function getStats() {
  const db = getDb()
  const totalProducts = db.products.length
  const totalOrders = db.orders.length
  const totalRevenue = db.orders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.total, 0)
  const pendingOrders = db.orders.filter(o => o.status === 'pending').length
  const outOfStock = db.products.filter(p => !p.inStock).length
  
  // Products by category
  const productsByCategory = db.categories.map(cat => ({
    category: cat.name,
    count: db.products.filter(p => p.category === cat.id).length,
  }))
  
  // Recent orders
  const recentOrders = [...db.orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
  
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
