import cart from '../assets/cart.avif'

export default function About() {
  return (
    <div style={{ maxWidth:800, margin:'0 auto', padding:'40px 24px 60px' }}>
      <div style={{ fontSize:'1.6rem', fontWeight:700, color:'var(--green)', textAlign:'center', marginBottom:28 }}>About Us</div>
      <div style={{ background:'white', border:'1.5px solid var(--border)', borderRadius:'var(--radius)', padding:'36px 40px' }}>
        <div style={{ width:'100%', maxWidth:360, margin:'0 auto 28px', borderRadius:'var(--radius)', overflow:'hidden', background:'#f0e8e0', display:'flex', alignItems:'center', justifyContent:'center', minHeight:220, padding:20 }}>
          <img src={cart} alt="About GroCo" style={{ width:'100%', maxWidth:300, objectFit:'contain' }}/>
        </div>
        {[
          'We are a modern fresh grocery brand focused on creating stylish, comfortable, and high-quality products for everyday life. Our goal is to offer designs that are both trendy and timeless, giving customers confidence in every outfit they wear.',
          'We believe in using good materials, sustainable practices, and thoughtful craftsmanship. Every piece we create is made with attention to detail and a passion for fashion.',
          'Our team brings together creativity, experience, and fresh ideas to deliver the best for our customers. We\'re committed to offering a smooth shopping experience and products that inspire your personal style.',
          'Thank you for being a part of our journey. Together, we continue to shape a better and more stylish future.'
        ].map((p, i) => (
          <p key={i} style={{ color:'#1a6b1a', fontSize:'0.92rem', lineHeight:1.8, marginBottom:16 }}>{p}</p>
        ))}
      </div>
    </div>
  )
}
