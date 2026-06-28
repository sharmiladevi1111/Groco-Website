import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const statusSteps = [
  { title:'Order Placed',    desc:'We received your order on June 25, 2024',           done:true },
  { title:'Processing',      desc:'Your order is being prepared for shipment',          done:true, hasBar:true },
  { title:'Shipped',         desc:'Your package has left the warehouse',                done:true },
  { title:'Out for Delivery',desc:'Your package is on its way to your address',         done:false },
  { title:'Delivered',       desc:'Your package has been delivered',                    done:false },
]

export default function OrderTracking() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setTimeout(() => setProgress(75), 400)
  }, [])

  return (
    <div style={{ maxWidth:700, margin:'0 auto', padding:'36px 24px 60px' }}>
      <div style={{ fontSize:'1.5rem', fontWeight:700, color:'var(--green)', textAlign:'center', marginBottom:28 }}>Order Tracking</div>

      {/* Estimated Delivery */}
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'28px 32px', marginBottom:20 }}>
        <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:16 }}>Estimated Delivery</div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <p style={{ color:'#666', fontSize:'0.88rem' }}>Your order is expected to arrive by</p>
            <div style={{ fontSize:'1.2rem', fontWeight:800, color:'var(--green)' }}>Friday, July 3, 2026</div>
          </div>
          <div style={{ fontSize:'2.2rem' }}>🚚</div>
        </div>
      </div>

      {/* Order Status */}
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'28px 32px', marginBottom:20 }}>
        <div style={{ fontWeight:700, fontSize:'1rem', marginBottom:18 }}>Order Status</div>

        {/* Progress Bar */}
        <div style={{ marginBottom:24 }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.78rem', color:'#888', marginBottom:6 }}>
            <span>Order Progress</span><span>75% Complete</span>
          </div>
          <div style={{ height:6, background:'#e0e0e0', borderRadius:3, overflow:'hidden' }}>
            <div style={{ height:'100%', background:'var(--orange)', borderRadius:3, width:`${progress}%`, transition:'width 1s ease' }}></div>
          </div>
        </div>

        {/* Steps */}
        {statusSteps.map((s, i) => (
          <div key={i} style={{ display:'flex', gap:16, alignItems:'flex-start', paddingBottom: i < statusSteps.length-1 ? 14 : 0, marginBottom: i < statusSteps.length-1 ? 14 : 0, borderBottom: i < statusSteps.length-1 ? '1px solid #f5f5f5' : 'none' }}>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
              <div style={{ width:28, height:28, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.7rem', fontWeight:700, background: s.done ? 'var(--green)' : '#e0e0e0', color: s.done ? 'white' : '#aaa', flexShrink:0 }}>
                {s.done ? <i className="fa-solid fa-check" style={{ fontSize:'0.65rem' }}></i> : i+1}
              </div>
              {i < statusSteps.length - 1 && (
                <div style={{ width:2, flex:1, minHeight:20, marginTop:4, background: s.done ? 'var(--green)' : '#e0e0e0' }}></div>
              )}
            </div>
            <div style={{ flex:1 }}>
              <h4 style={{ fontSize:'0.92rem', fontWeight:700, marginBottom:3 }}>{s.title}</h4>
              <p style={{ fontSize:'0.82rem', color:'#888', lineHeight:1.5 }}>{s.desc}</p>
              {s.hasBar && (
                <div style={{ marginTop:6, height:4, background:'#e0e0e0', borderRadius:2, overflow:'hidden' }}>
                  <div style={{ width:'60%', height:'100%', background:'var(--orange)', borderRadius:2 }}></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Need Help */}
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'22px 28px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <p style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:4 }}>Need Help?</p>
          <p style={{ color:'#888', fontSize:'0.85rem' }}>If you have any questions about your order, our support team is here to help.</p>
        </div>
        <button style={{ padding:'10px 22px', background:'white', color:'var(--green)', border:'1.5px solid var(--green)', borderRadius:'var(--radius-sm)', fontWeight:600, fontSize:'0.85rem', cursor:'pointer', fontFamily:'Poppins,sans-serif', flexShrink:0 }}>
          Contact Support
        </button>
      </div>
    </div>
  )
}
