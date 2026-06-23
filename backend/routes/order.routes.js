const express = require('express')
const router = express.Router()
const orderController = require('../controllers/order.controller')
const requireAuth = require('../middleware/auth')

router.use(requireAuth)

router.post('/', orderController.checkout)
router.get('/', orderController.getMyOrders)
router.get('/:id', orderController.getOrderById)

module.exports = router