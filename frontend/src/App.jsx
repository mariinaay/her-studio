import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'
import ProductDetail from './pages/ProductDetail'
import MyAccount from './pages/MyAccount'
import Category from './pages/Category'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import ScrollToTop from './components/ScrollToTop'
import Dashboard from './pages/admin/Dashboard'
import ProtectedAdminRoute from './components/ProtectedAdminRoute'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="panier" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="contact" element={<Contact />} />
          <Route path="produit/:id" element={<ProductDetail />} />
          <Route path="mon-compte" element={<MyAccount />} />
          <Route path="produits/:type" element={<Category />} />
          <Route path="connexion" element={<SignIn />} />
          <Route path="inscription" element={<SignUp />} />
          <Route
            path="admin"
            element={
              <ProtectedAdminRoute>
                <Dashboard />
              </ProtectedAdminRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App