const orderModel = require('../models/order.model')
const cartModel = require('../models/cart.model')

async function checkout(req, res, next) {
  try {
    const cart = await cartModel.getOrCreateCart(req.user.id)
    const items = await cartModel.getCartItems(cart.id)

    if (items.length === 0) {
      return res.status(400).json({ message: 'Le panier est vide' })
    }

    const totalAmount = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)

    const order = await orderModel.createOrderFromCart(req.user.id, items, totalAmount)
    await cartModel.clearCart(cart.id)

    res.status(201).json(order)
  } catch (err) {
    next(err)
  }
}

async function getMyOrders(req, res, next) {
  try {
    const orders = await orderModel.getOrdersByUser(req.user.id)
    res.json(orders)
  } catch (err) {
    next(err)
  }
}

async function getOrderById(req, res, next) {
  try {
    const order = await orderModel.getOrderWithItems(req.params.id, req.user.id)
    if (!order) return res.status(404).json({ message: 'Commande introuvable' })
    res.json(order)
  } catch (err) {
    next(err)
  }
}

module.exports = { checkout, getMyOrders, getOrderById }