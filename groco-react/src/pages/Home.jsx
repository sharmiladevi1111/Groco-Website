import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import SectionHeading from '../components/SectionHeading'

// ===== IMAGE IMPORTS =====
import maingro   from '../assets/maingro.png'
import grocery   from '../assets/grocery.png'
import apple     from '../assets/apple.png'
import banana    from '../assets/banana.png'
import grapes    from '../assets/grapes.png'
import cucumber  from '../assets/cucumber.png'
import cheese    from '../assets/cheese.png'
import chicken   from '../assets/chicken.png'
import curd      from '../assets/curd.png'
import delivery  from '../assets/delivery.png'
import phone1    from '../assets/phone1.png'
import img2      from '../assets/img2.jpg'
import img3      from '../assets/img3.jpg'
import customer1 from '../assets/customer1.jpg'
import customer2 from '../assets/customer2.jpg'
import customer3 from '../assets/customer3.jpg'
import img1      from '../assets/img1.jpg'
import onion from '../assets/onion.png'
import orange from '../assets/orange.png'
import carrot from '../assets/carrot.png'
import watermelon from '../assets/watermelon.png'
import brinjal from '../assets/brinjal.png'
import dairy from '../assets/dairy.png'
import fruitbasket from '../assets/fruitbasket.png' 
import img4 from '../assets/img4.png'

const homeProducts = [
  { id:'v4', name:'Fresh Onion',  price:4.99,  img: onion, rating:4 },
  { id:'f1', name:'Fresh Orange',    price:4.99,  img: orange,   rating:4 },
  { id:'f2', name:'Fresh Carrot',     price:4.99,  img: carrot,    rating:5 },
  { id:'f3', name:'Fresh Apple',    price:4.99,  img: apple,   rating:4 },
  { id:'d1', name:'Fresh Watermelon',    price:8.99,  img: watermelon,   rating:4 },
  { id:'m1', name:'Fresh Brinjal',   price:8.99,  img: brinjal,  rating:4 },
]

const cats = [
  { id:'vegetables', label:'Fresh  Vegetables', icon: grocery,    discount:'Upto 45% Off' },
  { id:'dairy',      label:'Dairy Products',    icon: dairy,  discount:'Upto 45% Off' },
  { id:'fruits',     label:'Fresh  Fruits',     icon: fruitbasket,   discount:'Upto 45% Off' },
]

const reviews = [
  { img: customer1, name:'John Deo' },
  { img: customer2, name:'John Deo' },
  { img: customer3, name:'John Deo' },
]

const blogs = [
  { img: img1 },
  { img: img2 },
  { img: img3 },
]

const features = [
  { icon: img4,  title:'Fresh And Organic', desc:'Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.' },
  { icon: delivery, title:'Free Delivery',      desc:'Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.' },
  { icon: phone1,   title:'Easy Payment',       desc:'Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.' },
]

function Stars({ n = 4 }) {
  return <div className="stars">{[1,2,3,4,5].map(i => i <= n ? '★' : '☆').join('')}</div>
}

export default function Home() {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [activeFeature, setActiveFeature] = useState(1)
  const [activeCat, setActiveCat]         = useState(1)

  return (
    <div>
      {/* ===== HERO ===== */}
      <section style={{
        background: '#f2ebe0',
        minHeight: '700px',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Vegetable image — anchored bottom-left, bleeds off edge like prototype */}
        <div style={{
          position: 'absolute',
          width: '100%',
          maxHeight:'1000px',
        }}>
          <img
            src={maingro}
            alt="Fresh Vegetables"
            style={{
              width: '100%',
              objectFit: 'cover',
              display: 'block',
              
            }}
          />
        </div>

        {/* Right side content */}
        <div style={{
          marginLeft: 'auto',
          width: '55%',
          padding: '80px 100px 80px 40px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}>
          <h1 style={{
            fontSize: '2.8rem',
            fontWeight: 800,
            color: 'var(--green)',
            lineHeight: 1.2,
            marginBottom: 24,
          }}>
            Fresh And{' '}
            <span style={{ color: 'var(--orange)' }}>Organic</span>{' '}
            Products For You
          </h1>
          <p style={{
            color: '#666',
            fontSize: '1rem',
            lineHeight: 1.8,
            marginBottom: 40,
            maxWidth: 480,
            margin: '0 auto 40px',
          }}>
            Lorem ipsum Dolor,sit Amet Consectetur Adipisicing&nbsp;&nbsp;Elite .
            <br />
            Earum Aials Volupats Labore Est.Dolorum Tenetur!
          </p>
          <button
            style={{
              display: 'inline-block',
              padding: '16px 56px',
              border: '2px solid #333',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '1rem',
              color: '#222',
              background: 'white',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'Poppins, sans-serif',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
            onClick={() => navigate('/categories')}
            onMouseEnter={e => { e.target.style.background = 'var(--orange)'; e.target.style.color = 'white'; e.target.style.borderColor = 'var(--orange)' }}
            onMouseLeave={e => { e.target.style.background = 'white'; e.target.style.color = '#222'; e.target.style.borderColor = '#333' }}
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section style={{ padding:'64px 60px', background:'var(--body-bg)' }}>
        <SectionHeading our="Our" ribbon="Features" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }}>
          {features.map((f, i) => (
            <div
              key={i}
              onClick={() => setActiveFeature(i)}
              style={{
                background:'white',
                border:`2px solid ${activeFeature===i ? 'var(--orange)' : 'var(--border)'}`,
                borderRadius:'var(--radius)', padding:'28px 22px', textAlign:'center', cursor:'pointer',
                boxShadow: activeFeature===i ? '0 4px 20px rgba(232,98,42,0.15)' : 'none',
                transition:'all 0.2s'
              }}
            >
              <div style={{ background:'#f8f4f0', borderRadius:10, padding:24, marginBottom:18, minHeight:140, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <img src={f.icon} alt={f.title} style={{ width:110, height:110, objectFit:'contain' }}/>
              </div>
              <h3 style={{ fontSize:'1.05rem', fontWeight:700, color:'var(--green)', marginBottom:8 }}>{f.title}</h3>
              <p style={{ color:'var(--text-gray)', fontSize:'0.85rem', lineHeight:1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section style={{ padding:'64px 60px', background:'var(--section-alt)' }}>
        <SectionHeading our="Our" ribbon="products" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }}>
          {homeProducts.map(p => (
            <div
              key={p.id}
              style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'22px 18px 20px', textAlign:'center', transition:'box-shadow 0.2s, transform 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow='var(--shadow-hover)'; e.currentTarget.style.transform='translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow=''; e.currentTarget.style.transform='' }}
            >
              <div
                style={{ background:'#f8f4f0', border:'1.5px solid var(--border)', borderRadius:10, padding:18, marginBottom:14, minHeight:150, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}
                onClick={() => navigate(`/product/${p.id}`)}
              >
                <img src={p.img} alt={p.name} style={{ width:120, height:120, objectFit:'contain' }}/>
              </div>
              <h3 style={{ fontSize:'1rem', fontWeight:700, color:'var(--green)', marginBottom:6 }}>{p.name}</h3>
              <div style={{ color:'#888', fontSize:'0.9rem', marginBottom:6 }}>$4.99 – $10.99</div>
              <Stars n={p.rating} />
              <div style={{ marginTop:16 }}>
                <button
                  style={{ padding:'9px 30px', border:'2px solid #333', borderRadius:8, fontWeight:600, fontSize:'0.88rem', background:'white', color:'#222', cursor:'pointer', transition:'all 0.2s', fontFamily:'Poppins,sans-serif' }}
                  onClick={() => addToCart(p)}
                  onMouseEnter={e => { e.target.style.background='var(--green)'; e.target.style.color='white'; e.target.style.borderColor='var(--green)' }}
                  onMouseLeave={e => { e.target.style.background='white'; e.target.style.color='#222'; e.target.style.borderColor='#333' }}
                >Add to card</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section style={{ padding:'64px 60px', background:'var(--body-bg)' }}>
        <SectionHeading our="Our" ribbon="Categories" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }}>
          {cats.map((c, i) => (
            <div
              key={c.id}
              onClick={() => { setActiveCat(i); navigate(`/categories?cat=${c.id}`) }}
              style={{
                background:'white',
                border:`2px solid ${activeCat===i ? 'var(--orange)' : 'var(--border)'}`,
                borderRadius:'var(--radius)', padding:'22px 18px 20px', textAlign:'center', cursor:'pointer', transition:'border-color 0.2s'
              }}
            >
              <div style={{ background:'#f8f4f0', border:'1.5px solid var(--border)', borderRadius:10, padding:18, marginBottom:14, minHeight:150, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <img src={c.icon} alt={c.label} style={{ width:120, height:120, objectFit:'contain' }}/>
              </div>
              <h3 style={{ fontSize:'1rem', fontWeight:700, color:'var(--green)', marginBottom:6 }}>{c.label}</h3>
              <div style={{ color:'#888', fontSize:'0.88rem', marginBottom:14 }}>{c.discount}</div>
              <span style={{ display:'inline-block', padding:'9px 28px', border:'2px solid #333', borderRadius:8, fontWeight:600, fontSize:'0.88rem', background:'white', color:'#222' }}>
                Show More
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section id="reviews" style={{ padding:'64px 60px', background:'var(--section-alt)' }}>
        <SectionHeading our="Customer's" ribbon="Review" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }}>
          {reviews.map((r, i) => (
            <div key={i} style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'28px 22px' }}>
              <img
                src={r.img} alt=""
                style={{ width:68, height:68, borderRadius:'50%', objectFit:'cover', display:'block', margin:'0 auto 18px' }}
              />
              <p style={{ color:'#555', fontSize:'0.88rem', lineHeight:1.7, marginBottom:14 }}>
                Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.Dolorum Tenetur!
              </p>
              <h4 style={{ fontWeight:700, color:'var(--green)', fontSize:'0.95rem', marginBottom:6 }}>{r.name}</h4>
              <Stars n={4} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== BLOG ===== */}
      <section id="blog" style={{ padding:'64px 60px', background:'var(--body-bg)' }}>
        <SectionHeading our="Our" ribbon="Blog" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }}>
          {blogs.map((b, i) => (
            <div key={i} style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' }}>
              <img src={b.img} alt="Blog" style={{ width:'100%', height:180, objectFit:'cover' }}/>
              <div style={{ padding:'18px 18px 20px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', color:'#888', fontSize:'0.8rem', marginBottom:10, paddingBottom:10, borderBottom:'1px solid #eee' }}>
                  <span><i className="fa-solid fa-user" style={{ color:'var(--orange)', marginRight:5 }}></i>By Admin</span>
                  <span><i className="fa-solid fa-calendar" style={{ color:'var(--orange)', marginRight:5 }}></i>1st May,2021</span>
                </div>
                <h3 style={{ fontSize:'0.95rem', fontWeight:700, color:'var(--green)', marginBottom:8, lineHeight:1.4 }}>
                  Fresh  And Organic vegitables And Fruits
                </h3>
                <p style={{ color:'#888', fontSize:'0.82rem', marginBottom:14 }}>Lorem ipsum Dolor,sit Amet Consectetur Adipisicing  Elite</p>
                <button style={{ display:'inline-block', padding:'8px 24px', border:'2px solid #333', borderRadius:8, fontWeight:600, fontSize:'0.85rem', background:'white', color:'#222', cursor:'pointer', fontFamily:'Poppins,sans-serif' }}>
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
