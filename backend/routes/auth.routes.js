const express = require('express')
const router = express.Router()
const authController = require('../controllers/auth.controller')
const requireAuth = require('../middleware/auth')
const { validateSignup, validateLogin } = require('../middleware/validators')
const { loginLimiter } = require('../middleware/rateLimiter')

router.post('/register', validateSignup, authController.signup)
router.post('/login', loginLimiter, validateLogin, authController.login)
router.get('/me', requireAuth, authController.getMe)

module.exports = router