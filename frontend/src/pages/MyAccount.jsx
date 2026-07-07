import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../config/api'
import { formatPrice } from '../utils/formatPrice'

const STATUS_FR = {
  pending: 'En attente',
  paid: 'Payée',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
}

function MyAccount() {
  const { user, token, isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])

  useEffect(() => {
    if (!isLoggedIn || !token) return
    fetch(`${API_URL}/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err))
  }, [isLoggedIn, token])

  if (!isLoggedIn) {
    return (
      <main className="arccount-containe">
        <p>Tu dois être connecté pour voir cette page.</p>
        <Link to="/connexion">Se connecter</Link>
      </main>
    )
  }

  function handleLogout() {
    logout()
    navigate('/mon-compte')
  }

  return (
    <main className="account-container">
      <aside className="account-sidebar">
        <div className="user-greeting">
          <p className="welcome-text">Bonjour,</p>
          <h2 className="user-display-name">{user.firstName}</h2>
        </div>
        <nav className="sidebar-menu">
          <a href="#" className="menu-item active"><i className="fa-regular fa-user"></i> Informations personnelles</a>
          <Link to="/panier" className="menu-item"><i className="fa-solid fa-basket-shopping"></i> Mon Panier</Link>
          <button
            onClick={handleLogout}
            className="menu-item logout-item"
            style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }}
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Déconnexion
          </button>
        </nav>
      </aside>

      <section className="account-content">
        <h1 className="page-main-title">Mes Informations</h1>
        <p className="page-main-subtitle">Consultez vos données d'identité, vos coordonnées de livraison et vos historiques.</p>

        <div className="info-card-block">
          <div className="block-header">
            <h3><i className="fa-regular fa-id-card"></i> Données d'identité</h3>
          </div>
          <div className="block-body grid-2-cols">
            <div className="static-field">
              <span className="field-label">First Name *</span>
              <span className="field-value">{user.firstName || '—'}</span>
            </div>
            <div className="static-field">
              <span className="field-label">Last Name *</span>
              <span className="field-value">{user.lastName || '—'}</span>
            </div>
            <div className="static-field">
              <span className="field-label">Email Address *</span>
              <span className="field-value">{user.email || '—'}</span>
            </div>

          </div>
        </div>

        <div className="info-card-block">
          <div className="block-header">
            <h3><i className="fa-solid fa-clock-rotate-left"></i> Mes Commandes</h3>
          </div>
          <div className="block-body">
            {orders.length > 0 ? (
              orders.map((order) => (
                <div key={order.id} className="last-order-box" style={{ marginBottom: '20px' }}>
                  <div className="order-meta">
                    <span className="order-number">Commande n° {order.id}</span>
                    <span className="order-date">
                      Faite le : {new Date(order.created_at).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <div className="order-status" style={{ marginTop: '6px' }}>
                    Statut : <span className="status-badge">{STATUS_FR[order.status] || order.status}</span>
                  </div>
                  <div style={{ marginTop: '8px', color: '#888', fontSize: '0.9rem' }}>
                    Total : <strong>{formatPrice(order.total_amount)}</strong>
                  </div>
                  <OrderItems orderId={order.id} token={token} />
                </div>
              ))
            ) : (
              <p style={{ color: '#999', fontSize: '0.9rem' }}>Aucune commande pour le moment.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

function OrderItems({ orderId, token }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch(`${API_URL}/orders/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch((err) => console.error(err))
  }, [orderId, token])

  if (items.length === 0) return null

  return (
    <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
      {items.map((item) => (
        <div key={item.product_id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#f0ede8' }}>
            <img
              src={`http://localhost:5000${item.image_url}`}
              alt={item.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <span style={{ fontSize: '0.7rem', color: '#888', textAlign: 'center', maxWidth: '60px' }}>{item.name}</span>
          <span style={{ fontSize: '0.7rem', color: '#aaa' }}>x{item.quantity}</span>
        </div>
      ))}
    </div>
  )
}


export default MyAccount