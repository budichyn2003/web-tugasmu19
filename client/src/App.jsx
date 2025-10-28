import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Layanan from './pages/Layanan'
import Pricelist from './pages/Pricelist'
import Pembayaran from './pages/Pembayaran'
import Pemesanan from './pages/Pemesanan'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-gray-900">
      {!isAdminRoute && <Navbar />}
      <main className={!isAdminRoute ? "container mx-auto px-4 py-8" : ""}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/pricelist" element={<Pricelist />} />
          <Route path="/pembayaran" element={<Pembayaran />} />
          <Route path="/pemesanan" element={<Pemesanan />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

export default App