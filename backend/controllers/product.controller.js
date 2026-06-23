const productModel = require('../models/product.model')

async function getProducts(req, res, next) {
  try {
    const { category } = req.query
    const products = await productModel.getAllProducts(category)
    res.json(products)
  } catch (err) {
    next(err)
  }
}

async function getProductById(req, res, next) {
  try {
    const product = await productModel.getProductById(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Produit introuvable' })
    }
    res.json(product)
  } catch (err) {
    next(err)
  }
}

module.exports = { getProducts, getProductById }