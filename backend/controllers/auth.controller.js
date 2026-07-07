const bcrypt = require('bcrypt')
const userModel = require('../models/user.model')
const { generateToken } = require('../config/jwt')

async function signup(req, res, next) {
  try {
    const { firstName, lastName, email, password } = req.body

    const existingUser = await userModel.findByEmail(email)
    if (existingUser) {
      return res.status(409).json({ message: 'Un compte existe déjà avec cet email' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await userModel.createUser({ firstName, lastName, email, passwordHash })

const token = generateToken({ id: user.id, email: user.email, role: user.role })

    res.status(201).json({
      token,
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (err) {
    next(err)
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body

    const user = await userModel.findByEmail(email)
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
    }

    const isValid = await bcrypt.compare(password, user.password_hash)
    if (!isValid) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
    }

const token = generateToken({ id: user.id, email: user.email, role: user.role })

    res.json({
      token,
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (err) {
    next(err)
  }
}

async function getMe(req, res, next) {
  try {
    const user = await userModel.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' })
    }
    res.json({
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      role: user.role,
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { signup, login, getMe }