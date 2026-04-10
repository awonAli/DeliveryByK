// MySQL connection utility for the project
import mysql from 'mysql2/promise'

// You can set these via environment variables or edit directly for local dev
export const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '!12345!',
  database: process.env.MYSQL_DATABASE || 'DeliveryByK',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export default pool
