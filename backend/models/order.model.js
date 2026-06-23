const pool = require('../config/db')

async function createOrderFromCart(userId, cartItems, totalAmount) {
  const orderResult = await pool.query(
    'INSERT INTO orders (user_id, total_amount) VALUES ($1, $2) RETURNING *',
    [userId, totalAmount]
  )
  const order = orderResult.rows[0]

  for (const item of cartItems) {
    await pool.query(
      `INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase)
       VALUES ($1, $2, $3, $4)`,
      [order.id, item.product_id, item.quantity, item.price]
    )
  }

  return order
}

async function getOrdersByUser(userId) {
  const result = await pool.query(
    'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  )
  return result.rows
}

async function getOrderWithItems(orderId, userId) {
  const orderResult = await pool.query(
    'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
    [orderId, userId]
  )
  const order = orderResult.rows[0]
  if (!order) return null

  const itemsResult = await pool.query(
    `SELECT oi.quantity, oi.price_at_purchase, p.name, p.id AS product_id, p.image_url
     FROM order_items oi
     JOIN products p ON p.id = oi.product_id
     WHERE oi.order_id = $1`,
    [orderId]
  )

  return { ...order, items: itemsResult.rows }
}

module.exports = { createOrderFromCart, getOrdersByUser, getOrderWithItems }