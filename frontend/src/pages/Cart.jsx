import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatPrice'


function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal, total } = useCart()

  if (items.length === 0) {
  return (
    <main className="checkout-wrapper">
      <h1 className="page-title">PANIER</h1>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        gap: '20px'
      }}>
        <i className="fa-solid fa-basket-shopping" style={{ fontSize: '3rem', color: '#c7bdae' }}></i>
        <h2 style={{ fontFamily: 'inherit', fontWeight: '400', fontSize: '1.4rem', color: '#555' }}>
          Votre panier est vide
        </h2>
        <p style={{ color: '#999', fontSize: '0.95rem' }}>
          Vous n'avez pas encore ajouté de produits à votre panier.
        </p>
        <Link
          to="/produits/boucle"
          style={{
            marginTop: '10px',
            padding: '14px 32px',
            backgroundColor: '#3b3b3b',
            color: '#fff',
            textDecoration: 'none',
            fontSize: '0.85rem',
            letterSpacing: '1px',
            borderRadius: '2px'
          }}
        >
          DÉCOUVRIR NOS PRODUITS
        </Link>
      </div>
    </main>
  )
}

  return (
    <main className="checkout-wrapper">
      <h1 className="page-title">PANIER</h1>

      <table className="cart-table">
        <thead>
          <tr>
            <th className="th-product">Produit</th>
            <th className="th-empty"></th>
            <th className="th-price">Prix</th>
            <th className="th-qty">Quantité</th>
            <th className="th-subtotal">Sous-total</th>
            <th className="th-actions"></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr className="cart-item-row" key={item.id}>
<td className="td-img">
  <Link to={`/produit/${item.id}`} style={{ textDecoration: 'none' }}>
    <div className="product-img-placeholder">
      <img
        src={`http://localhost:5000${item.image_url}`}
        alt={item.name}
        style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
      />
    </div>
  </Link>
</td>
              <td className="td-details">
  <Link to={`/produit/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    <h2 className="product-name">{item.name}</h2>
  </Link>
</td>
              <td className="td-price">{formatPrice(item.price)}</td>
              <td className="td-qty">
                <div className="qty-counter">
                  <button type="button" className="qty-control btn-down" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    className="qty-input"
                    onChange={(e) => updateQuantity(item.id, Math.max(1, Number(e.target.value)))}
                  />
                  <button type="button" className="qty-control btn-up" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </td>
              <td className="td-subtotal">{formatPrice(item.price * item.quantity)}</td>
              <td className="td-remove">
                <button type="button" className="remove-item-btn" aria-label="Delete item" onClick={() => removeFromCart(item.id)}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-table-actions">
        <div className="summary-section-container">
          <div className="cart-summary-box">
            <h3>Total du Panier</h3>
            <div className="summary-line">
              <span>Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-line shipping-line">
              <span>Frais de Livraison</span>
              <span>Gratuit</span>
            </div>
            <div className="summary-line total-final-line">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link
              to="/checkout"
              className="btn-proceed-checkout"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', boxSizing: 'border-box' }}
            >
              PASSER COMMANDE
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Cart