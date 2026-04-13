import { pool } from '@/lib/mysql'
import { RowDataPacket } from 'mysql2/promise'

export interface GiftItem {
  id: string
  name: string
  price: number
  image: string | null
  category: string
}

export async function getGiftItems(category?: string): Promise<GiftItem[]> {
  let query = 'SELECT * FROM giftitems'
  const params: any[] = []
  if (category) {
    query += ' WHERE category = ?'
    params.push(category)
  }
  const [rows] = await pool.query(query, params)
  return (rows as any[]).map((row) => ({
    ...row,
    image: row.image || null,
  }))
}

export async function getGiftItemById(id: string): Promise<GiftItem | null> {
  const [rows] = await pool.query('SELECT * FROM giftitems WHERE id = ?', [id])
  const item = (rows as any[])[0]
  return item ? { ...item, image: item.image || null } : null
}

export async function createGiftItem(data: Omit<GiftItem, 'id'>): Promise<GiftItem> {
  const id = crypto.randomUUID()
  await pool.query(
    'INSERT INTO giftitems (id, name, price, image, category) VALUES (?, ?, ?, ?, ?)',
    [id, data.name, data.price, data.image || null, data.category]
  )
  return { id, ...data }
}

export async function updateGiftItem(id: string, data: Partial<Omit<GiftItem, 'id'>>): Promise<GiftItem | null> {
  const item = await getGiftItemById(id)
  if (!item) return null
  await pool.query(
    'UPDATE giftitems SET name = ?, price = ?, image = ?, category = ? WHERE id = ?',
    [
      data.name ?? item.name,
      data.price ?? item.price,
      data.image ?? item.image,
      data.category ?? item.category,
      id,
    ]
  )
  return { ...item, ...data }
}

export async function deleteGiftItem(id: string): Promise<boolean> {
  const [result]: any = await pool.query('DELETE FROM giftitems WHERE id = ?', [id])
  return result.affectedRows > 0
}
function parseGiftItem(row: any): GiftItem {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    image: row.image,
    price: row.price,
  }
}
export async function getGiftItemsByCategory(category: string): Promise<GiftItem[]> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT id, name, category, image, price
     FROM giftitems
     WHERE category = ?`,
    [category]
  )

  return rows.map(parseGiftItem)
}
// ✅ FINAL FUNCTION
export async function getGiftItemCategories(): Promise<Array<{ id: string; name: string }>> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `
    SELECT DISTINCT 
      category AS id,
      category AS name
    FROM giftitems
    WHERE category IS NOT NULL AND category != ''
    ORDER BY category ASC
    `
  )

  return rows as Array<{ id: string; name: string }>
}