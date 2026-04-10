// MySQL-based CRUD for products
import { pool } from '@/lib/mysql'
import { RowDataPacket, ResultSetHeader } from 'mysql2/promise'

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

function parseProductRow(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    nameAr: row.nameAr,
    description: row.description,
    price: row.price,
    originalPrice: row.originalPrice,
    images: typeof row.images === 'string' ? JSON.parse(row.images) : row.images || [],
    category: row.category,
    subcategory: row.subcategory,
    tags: typeof row.tags === 'string' ? JSON.parse(row.tags) : row.tags || [],
    inStock: !!row.inStock,
    rating: row.rating,
    reviewCount: row.reviewCount,
    sizes: typeof row.sizes === 'string' ? JSON.parse(row.sizes) : row.sizes || [],
    brand: row.brand,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export async function getAllProducts(): Promise<Product[]> {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM products'
  )
  return rows.map(parseProductRow)
}

export async function getProductById(id: string): Promise<Product | null> {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM products WHERE id = ?', [id]
  )
  if (rows.length === 0) return null
  return parseProductRow(rows[0])
}

export async function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const id = crypto.randomUUID()
  const now = new Date()
  const mysqlDate = now.toISOString().slice(0, 19).replace('T', ' ')
  await pool.query<ResultSetHeader>(
    `INSERT INTO products (id, name, nameAr, description, price, originalPrice, images, category, subcategory, tags, inStock, rating, reviewCount, sizes, brand, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      product.name,
      product.nameAr || null,
      product.description,
      product.price,
      product.originalPrice || null,
      JSON.stringify(product.images || []),
      product.category,
      product.subcategory || null,
      JSON.stringify(product.tags || []),
      product.inStock ? 1 : 0,
      product.rating || null,
      product.reviewCount || null,
      JSON.stringify(product.sizes || []),
      product.brand || null,
      mysqlDate,
      mysqlDate,
    ]
  )
  return {
    id,
    ...product,
    images: product.images || [],
    tags: product.tags || [],
    sizes: product.sizes || [],
    createdAt: mysqlDate,
    updatedAt: mysqlDate,
  }
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const existing = await getProductById(id)
  if (!existing) return null
  const now = new Date()
  const mysqlDate = now.toISOString().slice(0, 19).replace('T', ' ')
  const updated = {
    ...existing,
    ...updates,
    images: updates.images !== undefined ? updates.images : existing.images,
    tags: updates.tags !== undefined ? updates.tags : existing.tags,
    sizes: updates.sizes !== undefined ? updates.sizes : existing.sizes,
    updatedAt: mysqlDate,
  }
  await pool.query<ResultSetHeader>(
    `UPDATE products SET name=?, nameAr=?, description=?, price=?, originalPrice=?, images=?, category=?, subcategory=?, tags=?, inStock=?, rating=?, reviewCount=?, sizes=?, brand=?, updatedAt=? WHERE id=?`,
    [
      updated.name,
      updated.nameAr || null,
      updated.description,
      updated.price,
      updated.originalPrice || null,
      JSON.stringify(updated.images || []),
      updated.category,
      updated.subcategory || null,
      JSON.stringify(updated.tags || []),
      updated.inStock ? 1 : 0,
      updated.rating || null,
      updated.reviewCount || null,
      JSON.stringify(updated.sizes || []),
      updated.brand || null,
      updated.updatedAt,
      id,
    ]
  )
  return updated
}

export async function deleteProduct(id: string): Promise<boolean> {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM products WHERE id = ?', [id]
  )
  return result.affectedRows > 0
}
