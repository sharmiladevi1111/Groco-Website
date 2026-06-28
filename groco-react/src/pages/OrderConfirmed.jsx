import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Stepper from '../components/Stepper'
import apple   from '../assets/apple.png'
import chicken from '../assets/chicken.png'

const fallbackItems = [
  { img: apple,   name:'Fresh Apple',   qty:1, price:4.99  },
  { img: chicken, name:'Fresh Chicken', qty:1, price:8.99  },
]

export default function OrderConfirmed() {
  const navigate = useNavigate()
  const { cart, clearCart } = useCart()
  const items   = cart.length > 0 ? cart : fallbackItems
  const subtotal = items.reduce((s,i) => s + i.price*i.qty, 0)

  return (
    <div style={{ maxWidth:680, margin:'0 auto', padding:'36px 24px 60px' }}>
      <Stepper steps={['Shipping','Payment','Confirm']} currentStep={2} />

      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'40px 36px', textAlign:'center', marginBottom:24 }}>
        <div style={{ width:64, height:64, background:'var(--green)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', fontSize:'1.8rem', color:'white' }}>
          <i className="fa-solid fa-check"></i>
        </div>
        <h1 style={{ fontSize:'1.8rem', fontWeight:800, color:'var(--green)', marginBottom:10 }}>Payment Confirmed</h1>
        <p style={{ color:'#666', fontSize:'0.9rem', lineHeight:1.6 }}>Thank you for your purchase! Your order has been successfully processed.</p>
      </div>

      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'24px 28px', marginBottom:24 }}>
        <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:18 }}>Order Summary</div>
        {items.map((item, i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:14, paddingBottom:12, marginBottom:12, borderBottom:'1px solid #f0f0f0' }}>
            <div style={{ width:52, height:52, background:'#f8f4f0', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, overflow:'hidden' }}>
              <img src={item.img} alt={item.name} style={{ width:44, height:44, objectFit:'contain' }}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:'0.9rem', fontWeight:600 }}>{item.name}</div>
              <div style={{ fontSize:'0.78rem', color:'#888' }}>Quantity: {item.qty}</div>
            </div>
            <div style={{ fontWeight:700 }}>${(item.price*item.qty).toFixed(2)}</div>
          </div>
        ))}
        <div style={{ paddingTop:14, borderTop:'1px solid #f0f0f0' }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem', marginBottom:6 }}>
            <span style={{ color:'#888' }}>Subtotal</span><span style={{ fontWeight:600 }}>${subtotal.toFixed(2)}</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem', marginBottom:6 }}>
            <span style={{ color:'#888' }}>Shipping</span><span style={{ fontWeight:600 }}>$15.00</span>
          </div>
          <hr style={{ border:'none', borderTop:'1px solid #f0f0f0', margin:'8px 0' }}/>
          <div style={{ display:'flex', justifyContent:'space-between', fontWeight:800, fontSize:'1rem' }}>
            <span>Total</span><span style={{ color:'var(--green)' }}>${(subtotal+15).toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'24px 28px', textAlign:'center', marginBottom:24 }}>
        <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:12 }}>Next Steps</div>
        <p style={{ color:'#666', fontSize:'0.88rem', lineHeight:1.6, marginBottom:20 }}>
          You will receive an email confirmation shortly with your order data is and tracking information.<br/>
          If you have any questions, please contact our support team.
        </p>
        <div style={{ display:'flex', gap:14, justifyContent:'center' }}>
          <button
            style={{ padding:'12px 24px', background:'var(--orange)', color:'white', border:'none', borderRadius:'var(--radius-sm)', fontWeight:700, fontSize:'0.88rem', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
            onClick={() => { clearCart(); navigate('/categories') }}
          >Continue Shopping</button>
          <button
            style={{ padding:'12px 24px', background:'white', color:'#333', border:'1.5px solid #333', borderRadius:'var(--radius-sm)', fontWeight:600, fontSize:'0.88rem', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
            onClick={() => navigate('/order-tracking')}
          >View Tracking Details</button>
        </div>
      </div>
    </div>
  )
}
