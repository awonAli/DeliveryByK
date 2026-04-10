// MySQL-based CRUD for categories
import { pool } from '@/lib/mysql'
import { RowDataPacket, ResultSetHeader } from 'mysql2/promise'

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  subcategories: any[]
  createdAt: string
  updatedAt: string
}

export async function getAllCategories(): Promise<Category[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM categories'
    )
    console.log('Fetched categories from MySQL:', rows)
    return rows.map(row => {
      let subcategories = (row as any).subcategories
      if (typeof subcategories === 'string') {
        try {
          subcategories = JSON.parse(subcategories)
        } catch {
          subcategories = []
        }
      } else if (!Array.isArray(subcategories)) {
        subcategories = []
      }
      return {
        id: (row as any).id,
        name: (row as any).name,
        slug: (row as any).slug,
        description: (row as any).description,
        image: (row as any).image,
        subcategories,
        createdAt: (row as any).createdAt,
        updatedAt: (row as any).updatedAt,
      }
    })
  } catch (err) {
    console.error('MySQL getAllCategories error:', err)
    throw err
  }
}

export async function getCategoryById(id: string): Promise<Category | null> {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM categories WHERE id = ?', [id]
  )
  if (rows.length === 0) return null
  const row = rows[0] as any
  let subcategories = row.subcategories
  if (typeof subcategories === 'string') {
    try {
      subcategories = JSON.parse(subcategories)
    } catch {
      subcategories = []
    }
  } else if (!Array.isArray(subcategories)) {
    subcategories = []
  }
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    image: row.image,
    subcategories,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export async function createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Promise<Category> {
  const id = crypto.randomUUID()
  const now = new Date()
  const mysqlDate = now.toISOString().slice(0, 19).replace('T', ' ')
  const subcategories = JSON.stringify(category.subcategories || [])
  await pool.query<ResultSetHeader>(
    'INSERT INTO categories (id, name, slug, description, image, subcategories, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [id, category.name, category.slug, category.description || '', category.image || '', subcategories, mysqlDate, mysqlDate]
  )
  return {
    id,
    ...category,
    description: category.description || '',
    image: category.image || '',
    subcategories: category.subcategories || [],
    createdAt: mysqlDate,
    updatedAt: mysqlDate,
  }
}

export async function updateCategory(id: string, updates: Partial<Category>): Promise<Category | null> {
  const existing = await getCategoryById(id)
  console.log('Existing category before update:', existing)
  if (!existing) return null
  const now = new Date()
  const mysqlDate = now.toISOString().slice(0, 19).replace('T', ' ')
  const updated = {
    ...existing,
    ...updates,
    subcategories: updates.subcategories !== undefined ? updates.subcategories : existing.subcategories,
    updatedAt: mysqlDate,
  }
  await pool.query<ResultSetHeader>(
    'UPDATE categories SET name=?, slug=?, description=?, image=?, subcategories=?, updatedAt=? WHERE id=?',
    [updated.name, updated.slug, updated.description || '', updated.image || '', JSON.stringify(updated.subcategories), updated.updatedAt, id]
  )
  return updated
}

export async function deleteCategory(id: string): Promise<boolean> {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM categories WHERE id = ?', [id]
  )
  return result.affectedRows > 0
}
