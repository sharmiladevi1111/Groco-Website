import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Stars({ count = 4 }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => i <= count ? '★' : '☆').join('')}
    </div>
  )
}

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist, showToast } = useCart()
  const navigate = useNavigate()
  const wishlisted = wishlist.includes(product.id)

  return (
    <div className="product-card">
      <button
        className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
        onClick={() => {
          toggleWishlist(product.id)
          showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
        }}
      >
        <i className="fa-solid fa-heart"></i>
      </button>

      <div
        className="product-img-emoji"
        style={{ cursor:'pointer' }}
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img
          src={product.img}
          alt={product.name}
          style={{ width:110, height:110, objectFit:'contain' }}
        />
      </div>

      <div className="product-price">${product.price.toFixed(2)}</div>
      <div className="product-name">{product.name}</div>
      <div className="product-sub">{product.sub}</div>
      <Stars count={product.rating} />

      <div className="card-actions">
        <button className="btn-add-now" onClick={() => addToCart(product)}>Add Now</button>
        <button className="btn-buy-now" onClick={() => navigate(`/product/${product.id}`)}>Buy Now</button>
      </div>
    </div>
  )
}
