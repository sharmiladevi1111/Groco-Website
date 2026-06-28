import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Footer() {
  const [email, setEmail] = useState('')
  const { showToast } = useCart()

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) { showToast('Subscribed successfully!'); setEmail('') }
    else showToast('Please enter your email', 'error')
  }

  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        {/* About */}
        <div>
          <div className="footer-logo-wrap"><i className="fa-solid fa-store"></i> GroCo</div>
          <p className="footer-about-text">Lorem ipsum Dolor,sit Amet Consectetur Adipisicing Elite Earum Aials Volupats Labore Est.Dolorum Tenetur!</p>
          <div className="social-icons-row">
            {['facebook-f','twitter','youtube','linkedin-in'].map(icon => (
              <div key={icon} className="social-icon"><i className={`fa-brands fa-${icon}`}></i></div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-col-title">contact Info</div>
          {[
            { icon:'phone', text:'+123-9887-0987' },
            { icon:'phone', text:'+123-9887-0987' },
            { icon:'envelope', text:'gayauthi@gmail.com' },
            { icon:'location-dot', text:'Mumbai, India-9989876' },
          ].map((c, i) => (
            <div key={i} className="footer-contact-row">
              <i className={`fa-solid fa-${c.icon}`}></i>
              <span>{c.text}</span>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div>
          <div className="footer-col-title">Quick Link</div>
          <ul className="footer-quick-links">
            {[
              { to:'/', label:'Home' },
              { to:'/categories', label:'Features' },
              { to:'/categories', label:'Products' },
              { to:'/categories', label:'Categories' },
              { to:'/#reviews', label:'Review' },
              { to:'/#blog', label:'Blog' },
            ].map(l => (
              <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <div className="footer-col-title">Newsletter</div>
          <p className="newsletter-desc">Subscribe For Latest Updates</p>
          <form onSubmit={handleSubscribe}>
            <input
              className="newsletter-input-field"
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button type="submit" className="btn-subscribe">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">&copy; 2026 GroCo. All Rights Reserved.</div>
    </footer>
  )
}
