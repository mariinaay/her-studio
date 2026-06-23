import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../config/api'

function Checkout() {
  const { items, subtotal, total, clearCart } = useCart()
  const { token, isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!isLoggedIn) {
      navigate('/connexion')
      return
    }

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Erreur lors de la commande')
      clearCart()
      setOrderPlaced(true)
    } catch (err) {
      setError(err.message)
    }
  }

  if (orderPlaced) {
    return (
      <main className="checkout-container">
        <section className="checkout-form-column">
          <h1 className="checkout-title">Merci pour votre commande !</h1>
          <p>Vous recevrez un email de confirmation prochainement.</p>
          <button onClick={() => navigate('/')} className="btn-submit-order">Retour à l'accueil</button>
        </section>
      </main>
    )
  }

  return (
    <main className="checkout-container">
      <section className="checkout-form-column">
        <h1 className="checkout-title">Checkout</h1>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h2 className="section-subtitle"><span className="step-number">1</span> Delivery</h2>

            <div className="input-group">
              <label htmlFor="email">Email address *</label>
              <input type="email" id="email" required placeholder="votre@email.com" />
            </div>

            <div className="input-row">
              <div className="input-group flex-1">
                <label htmlFor="first-name">First name *</label>
                <input type="text" id="first-name" required />
              </div>
              <div className="input-group flex-1">
                <label htmlFor="last-name">Last name *</label>
                <input type="text" id="last-name" required />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="phone">Phone number *</label>
              <input type="tel" id="phone" required />
            </div>

            <div className="input-group">
              <label htmlFor="address">Address *</label>
              <input type="text" id="address" required placeholder="Numéro, rue..." />
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-subtitle"><span className="step-number">2</span> Payment</h2>

            <div className="card-icons-row">
              <i className="fa-brands fa-cc-visa"></i>
              <i className="fa-brands fa-cc-mastercard"></i>
              <i className="fa-brands fa-cc-apple-pay"></i>
            </div>

            <div className="input-group">
              <label htmlFor="card-name">Nom sur la carte *</label>
              <input type="text" id="card-name" required placeholder="Ex: Marie Durant" />
            </div>

            <div className="input-group">
              <label htmlFor="card-number">Numéro de carte *</label>
              <div className="wrapper-input-icon">
                <input type="text" id="card-number" required maxLength="19" placeholder="4242 •••• •••• ••••" />
                <i className="fa-solid fa-credit-card field-icon"></i>
              </div>
            </div>

            <div className="input-row">
              <div className="input-group flex-1">
                <label htmlFor="card-expiry">Expiration *</label>
                <input type="text" id="card-expiry" required maxLength="5" placeholder="MM/AA" />
              </div>
              <div className="input-group flex-1">
                <label htmlFor="card-cvc">CVC / CVV *</label>
                <input type="text" id="card-cvc" required maxLength="4" placeholder="123" />
              </div>
            </div>
          </div>

          <button type="submit" className="btn-submit-order">PLACE ORDER</button>
        </form>
      </section>

      <aside className="checkout-summary-column">
        <div className="summary-sticky-box">
          <h2 className="summary-title">Your order</h2>

          <div className="checkout-items-list">
            {items.map((item) => (
              <div key={item.id} className="checkout-item-row">
                <div className="checkout-item-img">
                  <img
                    src={`http://localhost:5000${item.image_url}`}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                  />
                </div>
                <div className="checkout-item-info">
                  <p className="checkout-item-name">{item.name}</p>
                  <p className="checkout-item-qty">x{item.quantity}</p>
                </div>
                <p className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <hr className="summary-divider" />

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Cost</span>
            <span className="free-text">Free</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-row total-row">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </aside>
    </main>
  )
}

export default Checkout