import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const { pathname }  = useLocation()

  const links = [
    { to: '/',           label: 'Home' },
    { to: '/about',      label: 'About Us' },
    { to: '/categories', label: 'Categories' },
    { to: '/contact',   label: 'Contact' },
  ]

  return (
    <nav style={{
      background: '#fbd5c5',
      fontFamily: 'poppins',
      fontWeight:'bold',
      padding: '0 60px',
      height: 150,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    }}>

      {/* Logo */}
      <Link to="/" style={{ display:'flex', alignItems:'center', gap:8, fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'1.45rem', color:'var(--green)', textDecoration:'none' }}>
        <i className="fa-solid fa-store" style={{ color:'var(--orange)', fontSize:'1.25rem' }}></i>
        GroCo
      </Link>

      {/* Nav Links */}
      <ul style={{ display:'flex', gap:44, listStyle:'none', margin:0, padding:0 }}>
        {links.map(l => {
          const isActive = pathname === l.to
          return (
            <li key={l.to}>
              <Link
                to={l.to}
                style={{
                  fontFamily: 'Poppins,sans-serif',
                  fontWeight: 800,
                  fontSize: '1.5rem',
                  color: isActive ? 'var(--orange)' : 'var(--green)',
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: '4px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => { if (!isActive) e.target.style.color = 'var(--orange)' }}
                onMouseLeave={e => { if (!isActive) e.target.style.color = 'var(--green)' }}
              >{l.label}</Link>
            </li>
          )
        })}
      </ul>

      {/* Icons */}
      <div style={{ display:'flex', gap:22, alignItems:'center' }}>
        <i className="fa-solid fa-magnifying-glass" style={{ fontSize:'1.15rem', color:'#333', cursor:'pointer' }}></i>

        <Link to="/cart" style={{ position:'relative', color:'#333', textDecoration:'none' }}>
          <i className="fa-solid fa-cart-shopping" style={{ fontSize:'1.15rem' }}></i>
          {cartCount > 0 && (
            <span style={{
              position:'absolute', top:-9, right:-9,
              background:'var(--orange)', color:'white',
              fontSize:'0.62rem', fontWeight:700,
              width:17, height:17, borderRadius:'50%',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:'Poppins,sans-serif',
            }}>{cartCount}</span>
          )}
        </Link>

        <i className="fa-solid fa-circle-user" style={{ fontSize:'1.15rem', color:'#333', cursor:'pointer' }}></i>
      </div>
    </nav>
  )
}
