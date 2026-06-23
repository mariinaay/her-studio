const rateLimit = require('express-rate-limit')

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Trop de tentatives, réessaie dans quelques minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
})

module.exports = { loginLimiter }