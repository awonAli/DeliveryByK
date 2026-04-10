// MySQL-based CRUD for orders
import { pool } from '@/lib/mysql'
import { RowDataPacket, ResultSetHeader } from 'mysql2/promise'

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  items: any[]
  status: string
  paymentStatus: string
  total: number
  createdAt: string
  updatedAt: string
}

function parseOrderRow(row: any): Order {
  return {
    id: row.id,
    customerName: row.customerName,
    customerEmail: row.customerEmail,
    items: typeof row.items === 'string' ? JSON.parse(row.items) : row.items || [],
    status: row.status,
    paymentStatus: row.paymentStatus,
    total: row.total,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export async function getAllOrders(): Promise<Order[]> {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM orders'
  )
  return rows.map(parseOrderRow)
}

export async function getOrderById(id: string): Promise<Order | null> {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM orders WHERE id = ?', [id]
  )
  if (rows.length === 0) return null
  return parseOrderRow(rows[0])
}

export async function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
  const now = new Date()
  const mysqlDate = now.toISOString().slice(0, 19).replace('T', ' ')
  const [countRows] = await pool.query<RowDataPacket[]>(
    'SELECT COUNT(*) as count FROM orders'
  )
  const orderCount = countRows[0].count + 1
  const id = `ORD-${String(orderCount).padStart(3, '0')}`
  await pool.query<ResultSetHeader>(
    `INSERT INTO orders (id, customerName, customerEmail, items, status, paymentStatus, total, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)` ,
    [
      id,
      order.customerName,
      order.customerEmail,
      JSON.stringify(order.items || []),
      order.status,
      order.paymentStatus,
      order.total,
      mysqlDate,
      mysqlDate,
    ]
  )
  return {
    id,
    ...order,
    items: order.items || [],
    createdAt: mysqlDate,
    updatedAt: mysqlDate,
  }
}

export async function updateOrder(id: string, updates: Partial<Order>): Promise<Order | null> {
  const existing = await getOrderById(id)
  if (!existing) return null
  const now = new Date()
  const mysqlDate = now.toISOString().slice(0, 19).replace('T', ' ')
  const updated = {
    ...existing,
    ...updates,
    items: updates.items !== undefined ? updates.items : existing.items,
    updatedAt: mysqlDate,
  }
  await pool.query<ResultSetHeader>(
    `UPDATE orders SET customerName=?, customerEmail=?, items=?, status=?, paymentStatus=?, total=?, updatedAt=? WHERE id=?`,
    [
      updated.customerName,
      updated.customerEmail,
      JSON.stringify(updated.items || []),
      updated.status,
      updated.paymentStatus,
      updated.total,
      updated.updatedAt,
      id,
    ]
  )
  return updated
}
