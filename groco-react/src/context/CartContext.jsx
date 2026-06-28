import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('groco_cart') || '[]') } catch { return [] }
  })
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('groco_wishlist') || '[]') } catch { return [] }
  })
  const [toast, setToast] = useState({ msg: '', show: false, type: 'success' })

  const saveCart = (newCart) => {
    setCart(newCart)
    localStorage.setItem('groco_cart', JSON.stringify(newCart))
  }

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, show: true, type })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2800)
  }, [])

  const addToCart = useCallback((item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      const newCart = existing
        ? prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...item, qty: 1 }]
      localStorage.setItem('groco_cart', JSON.stringify(newCart))
      return newCart
    })
    showToast(`${item.name} added to cart!`)
  }, [showToast])

  const removeFromCart = useCallback((id) => {
    setCart(prev => {
      const newCart = prev.filter(i => i.id !== id)
      localStorage.setItem('groco_cart', JSON.stringify(newCart))
      return newCart
    })
  }, [])

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) { removeFromCart(id); return }
    setCart(prev => {
      const newCart = prev.map(i => i.id === id ? { ...i, qty } : i)
      localStorage.setItem('groco_cart', JSON.stringify(newCart))
      return newCart
    })
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    setCart([])
    localStorage.setItem('groco_cart', '[]')
  }, [])

  const toggleWishlist = useCallback((id) => {
    setWishlist(prev => {
      const newList = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      localStorage.setItem('groco_wishlist', JSON.stringify(newList))
      return newList
    })
  }, [])

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, clearCart,
      wishlist, toggleWishlist,
      cartTotal, cartCount,
      toast, showToast
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() { return useContext(CartContext) }
