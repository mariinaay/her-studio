import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { API_URL, SERVER_URL } from '../config/api'
import { formatPrice } from '../utils/formatPrice'

function Category() {
  const { type } = useParams()
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch(`${API_URL}/products?category=${type}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err))
  }, [type])

  return (
    <main className="shop-container">
      <h2 className="section-title">BEST SELLERS</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <Link
              to={`/produit/${product.id}`}
              style={{ textDecoration: 'none', color: 'inherit', display: 'block', width: '100%', height: '100%' }}
            >
              <div className="product-image-container">
                <img
                  src={`${SERVER_URL}${product.image_url}`}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{formatPrice(product.price)}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Category