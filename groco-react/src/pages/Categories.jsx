import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { products as allProds } from '../data/products'
import ProductCard from '../components/ProductCard'

const sidebarLinks = [
  { id:'vegetables', label:'Vegetables' },
  { id:'fruits',     label:'Fruits' },
  { id:'dairy',      label:'Dairy Products' },
  { id:'meat',       label:'Fresh Meats' },
]

export default function Categories() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const catParam = searchParams.get('cat') || 'vegetables'
  const [activeCat, setActiveCat] = useState(catParam)

  useEffect(() => {
    setActiveCat(searchParams.get('cat') || 'vegetables')
  }, [searchParams])

  const handleCatClick = (id) => {
    setActiveCat(id)
    navigate(`/categories?cat=${id}`)
  }

  const currentProducts = allProds[activeCat] || []

  return (
    <div style={{ background:'var(--body-bg)', minHeight:'80vh' }}>
      <div className="cat-layout">
        {/* Sidebar */}
        <aside className="sidebar-card">
          <div className="sidebar-title">Categories</div>
          <div className="sidebar-line"></div>
          {sidebarLinks.map(l => (
            <button
              key={l.id}
              className={`sidebar-link ${activeCat === l.id ? 'active' : ''}`}
              onClick={() => handleCatClick(l.id)}
            >{l.label}</button>
          ))}
        </aside>

        {/* Products */}
        <div>
          <div className="products-grid-3">
            {currentProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
