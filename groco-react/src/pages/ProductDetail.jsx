import { useParams, useNavigate } from 'react-router-dom'
import { allProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import chicken from '../assets/chicken.png'

function Stars({ n = 4 }) {
  return <div className="stars">{[1,2,3,4,5].map(i => i <= n ? '★' : '☆').join('')}</div>
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = allProducts.find(p => p.id === id) || {
    id:'m1', name:'Fresh Chicken', price:8.99, img: chicken, sub:'Avain milk', rating:4
  }

  const reviews = [
    { name:'Maheshwari', text:'The product was so fresh! Its receive perfectly', rating:4 },
    { name:'Maheshwari', text:'The product was so fresh! Its receive perfectly', rating:4 },
  ]

  return (
    <div style={{ maxWidth:900, margin:'40px auto', padding:'0 24px 60px' }}>
      {/* Product Card */}
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:40, display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center', marginBottom:24 }}>
        <div style={{ background:'#f8f4f0', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:32, display:'flex', alignItems:'center', justifyContent:'center', minHeight:260 }}>
          <img src={product.img} alt={product.name} style={{ width:220, height:220, objectFit:'contain' }}/>
        </div>
        <div>
          <h1 style={{ fontSize:'1.8rem', fontWeight:800, color:'var(--green)', marginBottom:6 }}>{product.name}</h1>
          <div style={{ color:'#888', fontSize:'0.9rem', marginBottom:16 }}>{product.sub}</div>
          <div style={{ fontSize:'2.2rem', fontWeight:800, color:'var(--orange)', marginBottom:20 }}>${product.price.toFixed(2)}</div>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:24 }}>
            <span style={{ fontSize:'1.2rem', fontWeight:700, color:'var(--green)' }}>{product.rating}</span>
            <Stars n={product.rating} />
          </div>
          <div style={{ display:'flex', gap:14 }}>
            <button
              style={{ display:'flex', alignItems:'center', gap:8, padding:'12px 28px', border:'2px solid #333', borderRadius:'var(--radius-sm)', fontWeight:600, fontSize:'0.9rem', background:'white', color:'#222', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
              onClick={() => addToCart(product)}
            >
              <i className="fa-solid fa-cart-shopping"></i> Add to Cart
            </button>
            <button
              style={{ padding:'12px 32px', background:'var(--orange)', color:'white', border:'none', borderRadius:'var(--radius-sm)', fontWeight:700, fontSize:'0.9rem', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
              onClick={() => navigate('/checkout')}
            >Buy Now</button>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'28px 32px', marginBottom:20 }}>
        <h2 style={{ fontSize:'1.1rem', fontWeight:700, marginBottom:14 }}>Product Details</h2>
        <p style={{ color:'#555', fontSize:'0.9rem', lineHeight:1.7 }}>The Dress was Make by Sol Cotton Cloth. the color was purple.Quantity was one</p>
      </div>

      {/* Reviews */}
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'28px 32px' }}>
        <h2 style={{ fontSize:'1.1rem', fontWeight:700, marginBottom:18 }}>Review</h2>
        {reviews.map((r, i) => (
          <div key={i} style={{ display:'flex', gap:14, marginBottom:20 }}>
            <div style={{ width:44, height:44, borderRadius:'50%', background:'#e0e0e0', display:'flex', alignItems:'center', justifyContent:'center', color:'#888', fontSize:'1.3rem', flexShrink:0 }}>
              <i className="fa-solid fa-user"></i>
            </div>
            <div>
              <h4 style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:4 }}>{r.name}</h4>
              <p style={{ color:'#666', fontSize:'0.85rem', marginBottom:4 }}>{r.text}</p>
              <Stars n={r.rating} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
