import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Menu from './pages/Menu'
import Kitchen from './pages/Kitchen'
import Login from './pages/Login'
import Admin from './pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Toaster />
          <div className="min-h-screen bg-[#fdf6f0]">
            <Navbar />
            <Routes>
              <Route path="/" element={<Navigate to="/menu?table=1" replace />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/kitchen" element={<Kitchen />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}