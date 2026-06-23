const pool = require('../config/db')

async function getAllProducts(category) {
  if (category) {
    const result = await pool.query('SELECT * FROM products WHERE category = $1', [category])
    return result.rows
  }
  const result = await pool.query('SELECT * FROM products')
  return result.rows
}

async function getProductById(id) {
  const result = await pool.query('SELECT * FROM products WHERE id = $1', [id])
  return result.rows[0] || null
}

module.exports = { getAllProducts, getProductById }