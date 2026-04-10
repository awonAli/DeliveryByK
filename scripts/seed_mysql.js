// Node.js script to seed MySQL from db.json
const fs = require('fs')
const path = require('path')
const mysql = require('mysql2/promise')

async function main() {
  const db = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/db.json'), 'utf8'))
  const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '!12345!',
    database: process.env.MYSQL_DATABASE || 'DeliveryByK',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  })

  // Seed products
  for (const p of db.products) {
    await pool.query(
      `INSERT IGNORE INTO products (id, name, nameAr, description, price, originalPrice, images, category, subcategory, tags, inStock, rating, reviewCount, sizes, brand, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.id,
        p.name,
        p.nameAr || null,
        p.description,
        p.price,
        p.originalPrice || null,
        JSON.stringify(p.images),
        p.category,
        p.subcategory || null,
        JSON.stringify(p.tags),
        p.inStock ? 1 : 0,
        p.rating || null,
        p.reviewCount || null,
        p.sizes ? JSON.stringify(p.sizes) : null,
        p.brand || null,
        p.createdAt,
        p.updatedAt,
      ]
    )
  }

  // Seed categories
  for (const c of db.categories) {
    await pool.query(
      `INSERT IGNORE INTO categories (id, name, slug, description, image, subcategories, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        c.id,
        c.name,
        c.slug,
        c.description || null,
        c.image || null,
        JSON.stringify(c.subcategories),
        c.createdAt,
        c.updatedAt,
      ]
    )
  }

  // Seed giftItems
  for (const g of db.giftItems) {
    await pool.query(
      `INSERT IGNORE INTO giftItems (id, name, price, image, category, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        g.id,
        g.name,
        g.price,
        g.image || null,
        g.category,
        g.createdAt,
        g.updatedAt,
      ]
    )
  }

  // Seed giftItemCategories
  for (const gcat of db.giftItemCategories) {
    await pool.query(
      `INSERT IGNORE INTO giftItemCategories (id, name) VALUES (?, ?)`,
      [gcat.id, gcat.name]
    )
  }

  // Seed orders
  for (const o of db.orders) {
    await pool.query(
      `INSERT IGNORE INTO orders (id, customerName, customerEmail, customerPhone, shippingAddress, items, subtotal, shipping, total, status, paymentStatus, notes, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        o.id,
        o.customerName,
        o.customerEmail,
        o.customerPhone || null,
        o.shippingAddress,
        JSON.stringify(o.items),
        o.subtotal,
        o.shipping,
        o.total,
        o.status,
        o.paymentStatus,
        o.notes || null,
        o.createdAt,
        o.updatedAt,
      ]
    )
  }

  // Seed settings (singleton row)
  if (db.settings) {
    await pool.query(
      `INSERT IGNORE INTO settings (storeName, currency, freeShippingThreshold, defaultShipping)
      VALUES (?, ?, ?, ?)`,
      [
        db.settings.storeName,
        db.settings.currency,
        db.settings.freeShippingThreshold,
        db.settings.defaultShipping,
      ]
    )
  }

  await pool.end()
  console.log('MySQL seed complete!')
}

main().catch(e => { console.error(e); process.exit(1) })
