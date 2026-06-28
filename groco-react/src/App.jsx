import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Home from './pages/Home'
import About from './pages/About'
import Categories from './pages/Categories'
import Contact from './pages/Contact'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Payment from './pages/Payment'
import OrderConfirmed from './pages/OrderConfirmed'
import OrderTracking from './pages/OrderTracking'

function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/"                 element={<Home />} />
            <Route path="/about"            element={<About />} />
            <Route path="/categories"       element={<Categories />} />
            <Route path="/Contact"         element={<Contact />} />
            <Route path="/product/:id"      element={<ProductDetail />} />
            <Route path="/cart"             element={<Cart />} />
            <Route path="/checkout"         element={<Checkout />} />
            <Route path="/payment"          element={<Payment />} />
            <Route path="/order-confirmed"  element={<OrderConfirmed />} />
            <Route path="/order-tracking"   element={<OrderTracking />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </CartProvider>
  )
}
