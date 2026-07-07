const express = require('express')
const jwt = require('jsonwebtoken')
const router = express.Router()
const pool = require('../config/db')

// Vérifie que la personne est connectée ET admin
function isAdmin(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Non connecté' })
  }
  try {
    const decoded = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET)
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé' })
    }
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Token invalide' })
  }
}

router.get('/dashboard', isAdmin, async (req, res) => {
  try {
    const end = req.query.end || new Date().toISOString().slice(0, 10)
    const start = req.query.start ||
      new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

    // --- Les cartes ---
    const ordersToday = await pool.query(
      `SELECT COUNT(*)::int AS total FROM orders WHERE created_at::date = CURRENT_DATE`
    )
    const ordersMonth = await pool.query(
      `SELECT COUNT(*)::int AS total FROM orders
       WHERE DATE_TRUNC('month', created_at) = DATE_TRUNC('month', CURRENT_DATE)`
    )
    const revenue = await pool.query(
      `SELECT COALESCE(SUM(total_amount), 0) AS total FROM orders
       WHERE created_at::date BETWEEN $1 AND $2`, [start, end]
    )
    const products = await pool.query(`SELECT COUNT(*)::int AS total FROM products`)
    const clients = await pool.query(
      `SELECT COUNT(*)::int AS total FROM users WHERE role = 'client'`
    )
    const lowStock = await pool.query(
      `SELECT id, name, stock FROM products WHERE stock <= 5 ORDER BY stock ASC`
    )

    // --- Les graphiques ---
    const salesByDay = await pool.query(
      `SELECT created_at::date AS date, SUM(total_amount) AS revenue, COUNT(*)::int AS orders
       FROM orders WHERE created_at::date BETWEEN $1 AND $2
       GROUP BY created_at::date ORDER BY date ASC`, [start, end]
    )
    const topProducts = await pool.query(
      `SELECT p.name, SUM(oi.quantity)::int AS sold
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       JOIN orders o ON o.id = oi.order_id
       WHERE o.created_at::date BETWEEN $1 AND $2
       GROUP BY p.id, p.name ORDER BY sold DESC LIMIT 5`, [start, end]
    )
    const recentOrders = await pool.query(
      `SELECT o.id, u.first_name || ' ' || u.last_name AS customer,
              o.total_amount AS total, o.status, o.created_at
       FROM orders o JOIN users u ON u.id = o.user_id
       ORDER BY o.created_at DESC LIMIT 8`
    )
    const ordersByStatus = await pool.query(
      `SELECT status, COUNT(*)::int AS count FROM orders GROUP BY status`
    )

    res.json({
      kpi: {
        ordersToday: ordersToday.rows[0].total,
        ordersMonth: ordersMonth.rows[0].total,
        revenue: revenue.rows[0].total,
        products: products.rows[0].total,
        clients: clients.rows[0].total,
        lowStockCount: lowStock.rows.length,
      },
      lowStock: lowStock.rows,
      salesByDay: salesByDay.rows,
      topProducts: topProducts.rows,
      recentOrders: recentOrders.rows,
      ordersByStatus: ordersByStatus.rows,
    })
  } catch (err) {
    console.error('Erreur dashboard :', err)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

module.exports = router