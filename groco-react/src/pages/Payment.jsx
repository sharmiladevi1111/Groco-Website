import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Stepper from '../components/Stepper'

export default function Payment() {
  const navigate = useNavigate()
  const { cartTotal, showToast } = useCart()
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')

  const formatCard = (val) => {
    val = val.replace(/\D/g,'').substring(0,16)
    return val.replace(/(.{4})/g,'$1 ').trim()
  }
  const formatExpiry = (val) => {
    val = val.replace(/\D/g,'').substring(0,4)
    return val.length >= 2 ? val.substring(0,2)+'/'+val.substring(2) : val
  }

  const processPayment = () => {
    if (!cardName || !cardNumber) { showToast('Please fill in all fields', 'error'); return }
    showToast('Processing payment...')
    setTimeout(() => navigate('/order-confirmed'), 1500)
  }

  const amount = Math.round((cartTotal + 5) * 83)

  return (
    <div style={{ maxWidth:700, margin:'0 auto', padding:'36px 24px 60px' }}>
      <Stepper steps={['Shipping','Payment','Confirm']} currentStep={1} />

      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'32px 36px' }}>
        <h2 style={{ fontSize:'1.4rem', fontWeight:700, color:'var(--green)', textAlign:'center', marginBottom:28 }}>Payment details</h2>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:32, alignItems:'start' }}>
          {/* Card Visual */}
          <div>
            <div style={{ background:'linear-gradient(135deg,#3b4fd8,#7b5ee8)', borderRadius:14, padding:'24px 22px', color:'white', minHeight:160, position:'relative', boxShadow:'0 8px 24px rgba(60,80,220,0.35)' }}>
              <div style={{ position:'absolute', top:14, right:14, display:'flex' }}>
                <div style={{ width:26, height:26, borderRadius:'50%', background:'#eb001b' }}></div>
                <div style={{ width:26, height:26, borderRadius:'50%', background:'#f79e1b', marginLeft:-8, mixBlendMode:'multiply' }}></div>
              </div>
              <div style={{ fontSize:'1rem', letterSpacing:2, marginTop:28, marginBottom:16, fontWeight:600 }}>
                {cardNumber || '9867 0433 2885 0848'}
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.75rem', opacity:0.85 }}>
                <span>{cardName || 'Card Holder'}</span>
                <span>{expiry || 'MM/YY'}</span>
              </div>
            </div>
            <div style={{ marginTop:16, fontSize:'0.88rem', color:'#555', fontWeight:500 }}>
              Payment amount <span style={{ color:'var(--orange)', fontWeight:800, fontSize:'1.1rem' }}>Rs.{amount}</span>
            </div>
          </div>

          {/* Form */}
          <div>
            <label className="form-label">Card holder name</label>
            <input className="form-input" style={{ marginBottom:14 }} type="text" value={cardName} onChange={e => setCardName(e.target.value)}/>

            <label className="form-label">Card Number</label>
            <input className="form-input" style={{ marginBottom:14 }} type="text" maxLength={19} value={cardNumber} onChange={e => setCardNumber(formatCard(e.target.value))}/>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 }}>
              <div>
                <label className="form-label">Expiry date</label>
                <input className="form-input" type="text" maxLength={5} placeholder="MM/YY" value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))}/>
              </div>
              <div>
                <label className="form-label">CVV</label>
                <input className="form-input" type="text" maxLength={3} value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g,''))}/>
              </div>
            </div>

            <div style={{ display:'flex', gap:12, justifyContent:'center', marginTop:8 }}>
              <button
                onClick={() => navigate('/checkout')}
                style={{ padding:'11px 28px', border:'1.5px solid #333', borderRadius:'var(--radius-sm)', background:'white', color:'#333', fontWeight:600, fontSize:'0.9rem', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
              >Cancel</button>
              <button
                onClick={processPayment}
                style={{ padding:'11px 32px', background:'var(--orange)', color:'white', border:'none', borderRadius:'var(--radius-sm)', fontWeight:700, fontSize:'0.9rem', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}
              >Pay Now</button>
            </div>
          </div>
        </div>
      </div>

      <div
        onClick={() => navigate('/checkout')}
        style={{ display:'flex', alignItems:'center', gap:6, color:'var(--green)', fontSize:'0.85rem', fontWeight:600, marginTop:18, cursor:'pointer', justifyContent:'center' }}
      >
        <i className="fa-solid fa-arrow-left"></i> Back
      </div>
    </div>
  )
}
