import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { API_URL, SERVER_URL } from '../config/api'
import { formatPrice } from '../utils/formatPrice'


function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [suggestions, setSuggestions] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(`${API_URL}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data)
        return fetch(`${API_URL}/products?category=${data.category}`)
      })
      .then((res) => res.json())
      .then((data) => {
        setSuggestions(data.filter((p) => p.id !== id).slice(0, 3))
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <main className="product-page-container"><p>Chargement...</p></main>
  }

  if (!product) {
    return <main className="product-page-container"><p>Produit introuvable.</p></main>
  }

  function handleAddToCart() {
    addToCart({ ...product, price: Number(product.price) }, quantity)
    navigate('/panier')
  }

  return (
    <main className="product-page-container">
      <div className="back-zone">
        <button onClick={() => navigate(-1)} className="btn-back">
          <i className="fa-solid fa-arrow-left"></i> Retour
        </button>
      </div>

      <section className="product-hero">
        <div className="product-gallery">
          <div className="main-image-placeholder">
            <img
              src={`${SERVER_URL}${product.image_url}`}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="thumbnails-grid">
            <div className="thumb-placeholder"></div>
            <div className="thumb-placeholder"></div>
            <div className="thumb-placeholder"></div>
            <div className="thumb-placeholder"></div>
          </div>
        </div>

        <div className="product-details">
          <div className="title-price-row">
            <h1 className="product-title">{product.name}</h1>
            <span className="product-price">{formatPrice(product.price)}</span>
          </div>

          <div className="purchase-zone">
            <div className="quantity-selector">
              <button type="button" className="qty-btn minus" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>—</button>
              <input
                type="number"
                className="qty-input"
                value={quantity}
                min="1"
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              />
              <button type="button" className="qty-btn plus" onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
            <button onClick={handleAddToCart} className="btn btn-secondary btn-cart">AJOUTER AU PANIER</button>
          </div>

          <div className="product-tabs">
            <div className="tab-item">
              <div className="tab-header">
                <span>Description</span>
              </div>
              <div className="tab-content">
                <p>{product.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="separator" />

      <section className="suggestions-section">
        <h2 className="suggestions-title">Vous pourriez aussi aimer</h2>

        <div className="suggestions-grid">
          {suggestions.map((p) => (
            <Link to={`/produit/${p.id}`} key={p.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="suggested-card">
                <div className="suggested-image-placeholder">
                  <img
                    src={`${SERVER_URL}${p.image_url}`}
                    alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <h3>{p.name}</h3>
                <p>{formatPrice(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ProductDetail