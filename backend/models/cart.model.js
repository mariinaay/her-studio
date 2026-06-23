const pool = require('../config/db')

async function getOrCreateCart(userId) {
  let result = await pool.query('SELECT * FROM carts WHERE user_id = $1', [userId])
  if (result.rows.length > 0) return result.rows[0]
  result = await pool.query('INSERT INTO carts (user_id) VALUES ($1) RETURNING *', [userId])
  return result.rows[0]
}

async function getCartItems(cartId) {
  const result = await pool.query(
    `SELECT ci.id, ci.quantity, p.id AS product_id, p.name, p.price, p.category, p.image_url
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = $1`,
    [cartId]
  )
  return result.rows
}
async function findItem(cartId, productId) {
  const result = await pool.query(
    'SELECT * FROM cart_items WHERE cart_id = $1 AND product_id = $2',
    [cartId, productId]
  )
  return result.rows[0] || null
}

async function addItem(cartId, productId, quantity) {
  const existing = await findItem(cartId, productId)
  if (existing) {
    const result = await pool.query(
      'UPDATE cart_items SET quantity = quantity + $1 WHERE id = $2 RETURNING *',
      [quantity, existing.id]
    )
    return result.rows[0]
  }
  const result = await pool.query(
    'INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *',
    [cartId, productId, quantity]
  )
  return result.rows[0]
}

async function updateItemQuantity(itemId, quantity) {
  const result = await pool.query(
    'UPDATE cart_items SET quantity = $1 WHERE id = $2 RETURNING *',
    [quantity, itemId]
  )
  return result.rows[0] || null
}

async function removeItem(itemId) {
  await pool.query('DELETE FROM cart_items WHERE id = $1', [itemId])
}

async function clearCart(cartId) {
  await pool.query('DELETE FROM cart_items WHERE cart_id = $1', [cartId])
}

module.exports = { getOrCreateCart, getCartItems, addItem, updateItemQuantity, removeItem, clearCart }