import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { API_URL } from '../config/api'

const CartContext = createContext()
const STORAGE_KEY = 'her-studio-cart'

export function CartProvider({ children }) {
  const { token, isLoggedIn } = useAuth()
  const [items, setItems] = useState([])

  useEffect(() => {
    if (isLoggedIn && token) {
      fetchCartFromServer()
    } else {
      const saved = localStorage.getItem(STORAGE_KEY)
      setItems(saved ? JSON.parse(saved) : [])
    }
  }, [isLoggedIn, token])

  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    }
  }, [items, isLoggedIn])

  async function fetchCartFromServer() {
    try {
      const res = await fetch(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      const mapped = data.items.map((item) => ({
  cartItemId: item.id,
  id: item.product_id,
  name: item.name,
  price: Number(item.price),
  category: item.category,
  image_url: item.image_url,
  quantity: item.quantity,
}))
      setItems(mapped)
    } catch (err) {
      console.error(err)
    }
  }

  async function addToCart(product, quantity = 1) {
    if (isLoggedIn && token) {
      try {
        await fetch(`${API_URL}/cart/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ productId: product.id, quantity }),
        })
        await fetchCartFromServer()
      } catch (err) {
        console.error(err)
      }
    } else {
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id)
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          )
        }
        return [...prev, { ...product, quantity }]
      })
    }
  }

  async function removeFromCart(id) {
    if (isLoggedIn && token) {
      const item = items.find((i) => i.id === id)
      if (!item) return
      try {
        await fetch(`${API_URL}/cart/items/${item.cartItemId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        })
        await fetchCartFromServer()
      } catch (err) {
        console.error(err)
      }
    } else {
      setItems((prev) => prev.filter((item) => item.id !== id))
    }
  }

  async function updateQuantity(id, quantity) {
    if (quantity < 1) return
    if (isLoggedIn && token) {
      const item = items.find((i) => i.id === id)
      if (!item) return
      try {
        await fetch(`${API_URL}/cart/items/${item.cartItemId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ quantity }),
        })
        await fetchCartFromServer()
      } catch (err) {
        console.error(err)
      }
    } else {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }

  function clearCart() {
    setItems([])
    if (!isLoggedIn) {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0
  const total = subtotal + shipping

  const value = { items, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, shipping, total }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}