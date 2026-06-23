const cartModel = require('../models/cart.model')

async function getCart(req, res, next) {
  try {
    const cart = await cartModel.getOrCreateCart(req.user.id)
    const items = await cartModel.getCartItems(cart.id)
    res.json({ cartId: cart.id, items })
  } catch (err) {
    next(err)
  }
}

async function addItem(req, res, next) {
  try {
    const { productId, quantity } = req.body
    const cart = await cartModel.getOrCreateCart(req.user.id)
    const item = await cartModel.addItem(cart.id, productId, quantity || 1)
    res.status(201).json(item)
  } catch (err) {
    next(err)
  }
}

async function updateItem(req, res, next) {
  try {
    const { quantity } = req.body
    const item = await cartModel.updateItemQuantity(req.params.itemId, quantity)
    if (!item) return res.status(404).json({ message: 'Article introuvable' })
    res.json(item)
  } catch (err) {
    next(err)
  }
}

async function removeItem(req, res, next) {
  try {
    await cartModel.removeItem(req.params.itemId)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

module.exports = { getCart, addItem, updateItem, removeItem }