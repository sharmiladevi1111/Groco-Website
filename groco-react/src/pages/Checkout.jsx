import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Stepper from '../components/Stepper'

export default function Checkout() {
  const navigate  = useNavigate()
  const { cart, cartTotal } = useCart()
  const [payMethod, setPayMethod] = useState('cash')
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', street:'', city:'', state:'', zip:'', country:'' })
  const [promo, setPromo] = useState('')

  const subtotal = cartTotal
  const shipping = 5.00
  const tax      = subtotal * 0.05
  const total    = subtotal + shipping + tax

  const handleContinue = () => {
    if (payMethod === 'cash') navigate('/order-confirmed')
    else navigate('/payment')
  }

  return (
    <div style={{ maxWidth:960, margin:'0 auto', padding:'36px 24px 60px' }}>
      <div style={{ fontSize:'1.6rem', fontWeight:700, color:'var(--green)', textAlign:'center', marginBottom:28 }}>Check Out</div>
      <Stepper steps={['Shipping','Payment','Confirm']} currentStep={0} />

      <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:28 }}>
        {/* Form */}
        <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:28 }}>
          <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:18 }}>Delivery information</div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
            {[{l:'First Name',k:'firstName'},{l:'Last Name',k:'lastName'}].map(f => (
              <div key={f.k}>
                <label className="form-label">{f.l}</label>
                <input className="form-input" type="text" value={form[f.k]} onChange={e => setForm({...form,[f.k]:e.target.value})}/>
              </div>
            ))}
          </div>
          {[
            {label:'Email Address',key:'email',type:'email'},
            {label:'Phone Number', key:'phone',type:'tel'},
            {label:'Street Address',key:'street',type:'text'},
          ].map(f => (
            <div key={f.key} style={{ marginBottom:14 }}>
              <label className="form-label">{f.label}</label>
              <input className="form-input" type={f.type} value={form[f.key]} onChange={e => setForm({...form,[f.key]:e.target.value})}/>
            </div>
          ))}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginBottom:14 }}>
            {[{l:'City',k:'city'},{l:'State / Province',k:'state'},{l:'ZIP / Postal Code',k:'zip'}].map(f=>(
              <div key={f.k}>
                <label className="form-label">{f.l}</label>
                <input className="form-input" type="text" value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})}/>
              </div>
            ))}
          </div>
          <div style={{ marginBottom:18 }}>
            <label className="form-label">Country</label>
            <input className="form-input" type="text" value={form.country} onChange={e=>setForm({...form,country:e.target.value})}/>
          </div>

          <div style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:12 }}>Payment Options</div>
          {['Cash','UPI','Netbanking'].map(m=>(
            <label key={m} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10, cursor:'pointer', fontSize:'0.9rem', color:'#555' }}>
              <input type="radio" name="pay" value={m.toLowerCase()} checked={payMethod===m.toLowerCase()} onChange={()=>setPayMethod(m.toLowerCase())} style={{ accentColor:'var(--orange)' }}/>
              {m}
            </label>
          ))}

          <div style={{ marginTop:18 }}>
            <div style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:10 }}>Promo Code</div>
            <div style={{ display:'flex', gap:10 }}>
              <input className="form-input" type="text" placeholder="Enter promo code" value={promo} onChange={e=>setPromo(e.target.value)} style={{ flex:1 }}/>
              <button className="btn-orange">Apply</button>
            </div>
          </div>

          <button
            onClick={handleContinue}
            style={{ width:'100%', marginTop:24, padding:14, background:'var(--orange)', color:'white', border:'none', borderRadius:'var(--radius-sm)', fontWeight:700, fontSize:'1rem', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
          >Continue to Payment</button>
        </div>

        {/* Order Summary */}
        <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:24, height:'fit-content' }}>
          <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:18 }}>Order Summary</div>
          {cart.length===0 ? (
            <p style={{ color:'#888', fontSize:'0.85rem' }}>No items in cart</p>
          ) : cart.map(item=>(
            <div key={item.id} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
              <div style={{ width:52, height:52, background:'#f8f4f0', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, overflow:'hidden' }}>
                <img src={item.img} alt={item.name} style={{ width:44, height:44, objectFit:'contain' }}/>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:'0.88rem', fontWeight:600 }}>{item.name}</div>
                <div style={{ fontSize:'0.78rem', color:'#888' }}>Quantity: {item.qty}</div>
              </div>
              <div style={{ fontWeight:700, fontSize:'0.9rem' }}>${(item.price*item.qty).toFixed(2)}</div>
            </div>
          ))}
          <hr style={{ border:'none', borderTop:'1px solid var(--border)', margin:'14px 0' }}/>
          {[{l:'Subtotal',v:`$${subtotal.toFixed(2)}`},{l:'Shipping',v:'$5.00'},{l:'Tax',v:`$${tax.toFixed(2)}`}].map(r=>(
            <div key={r.l} style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem', marginBottom:8 }}>
              <span style={{ color:'#666' }}>{r.l}</span><span style={{ fontWeight:600 }}>{r.v}</span>
            </div>
          ))}
          <hr style={{ border:'none', borderTop:'1px solid var(--border)', margin:'10px 0' }}/>
          <div style={{ display:'flex', justifyContent:'space-between', fontWeight:800, fontSize:'1rem' }}>
            <span>Total</span><span style={{ color:'var(--green)' }}>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
