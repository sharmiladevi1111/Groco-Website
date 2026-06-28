import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import apple from '../assets/apple.png'

export default function Cart() {
  const { cart, removeFromCart, cartTotal } = useCart()
  const navigate = useNavigate()
  const [coupon, setCoupon] = useState('')

  return (
    <div style={{ maxWidth:800, margin:'40px auto', padding:'0 24px 60px' }}>
      <div style={{ fontSize:'1.5rem', fontWeight:700, color:'var(--green)', marginBottom:24 }}>
        + C<span style={{ color:'var(--orange)' }}>a</span>rd
      </div>

      {cart.length === 0 ? (
        <div style={{ textAlign:'center', padding:'60px 0' }}>
          <img src={apple} alt="" style={{ width:100, opacity:0.3, marginBottom:20 }}/>
          <p style={{ color:'#888', fontSize:'1rem', marginBottom:20 }}>Your cart is empty!</p>
          <button className="btn-orange" onClick={() => navigate('/categories')}>Start Shopping</button>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'20px 24px', display:'flex', alignItems:'center', gap:20, marginBottom:16 }}>
              <div style={{ width:90, height:90, background:'#f8f4f0', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, overflow:'hidden' }}>
                <img src={item.img} alt={item.name} style={{ width:80, height:80, objectFit:'contain' }}/>
              </div>
              <div style={{ flex:1 }}>
                <h3 style={{ fontSize:'1rem', fontWeight:700, color:'var(--green)', marginBottom:4 }}>{item.name}</h3>
                <div style={{ color:'#888', fontSize:'0.9rem' }}>${item.price.toFixed(3)}</div>
              </div>
              <div style={{ color:'#666', fontSize:'0.9rem' }}>Qty: <strong>{item.qty}</strong></div>
              <button
                style={{ background:'none', border:'none', color:'#ccc', fontSize:'1.1rem', cursor:'pointer', padding:4 }}
                onClick={() => removeFromCart(item.id)}
                onMouseEnter={e => e.target.style.color='#e53935'}
                onMouseLeave={e => e.target.style.color='#ccc'}
              ><i className="fa-solid fa-trash"></i></button>
            </div>
          ))}

          <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'24px 28px', marginBottom:16 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontSize:'1rem', color:'#555', fontWeight:500 }}>Total &nbsp;:</span>
              <span style={{ fontSize:'1.3rem', fontWeight:800, color:'var(--green)' }}>${cartTotal.toFixed(3)}</span>
              <button className="btn-orange" onClick={() => navigate('/checkout')}>Checkout</button>
            </div>
          </div>

          <div style={{ display:'flex', gap:12, marginBottom:18 }}>
            <input
              style={{ flex:1, padding:'10px 16px', border:'1.5px solid var(--border)', borderRadius:'var(--radius-sm)', fontSize:'0.9rem', background:'var(--input-bg)', outline:'none' }}
              type="text" placeholder="Coupon Code"
              value={coupon} onChange={e => setCoupon(e.target.value)}
            />
            <button className="btn-orange">Apply Coupon</button>
          </div>

          <button
            style={{ display:'flex', alignItems:'center', gap:8, color:'var(--green)', fontWeight:600, fontSize:'0.9rem', background:'none', border:'none', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
            onClick={() => navigate('/categories')}
          >
            <i className="fa-solid fa-arrow-left"></i> Back to Shopping
          </button>
        </>
      )}
    </div>
  )
}
