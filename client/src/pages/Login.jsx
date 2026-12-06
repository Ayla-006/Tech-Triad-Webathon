import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, logout } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const isAdmin = params.get('as') === 'admin'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const role = await login(email, password)
      if (isAdmin && role !== 'owner') {
        logout()
        toast.error('This is not an admin account')
        return
      }
      toast.success('Welcome back!')
      navigate(role === 'owner' ? '/admin' : '/kitchen')
    } catch {
      toast.error('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  const input = 'w-full bg-[#fdf6f0] border border-transparent rounded-full px-5 py-3 outline-none focus:border-[#e8291c] focus:bg-white transition'

  return (
    <div className="max-w-sm mx-auto mt-16 card-soft p-8">
      <div className="text-center mb-6">
        <p className="font-script text-2xl text-[#e8291c]">Welcome back</p>
        <h1 className="font-display text-3xl font-bold">
          {isAdmin ? 'Admin' : 'Kitchen Staff'} <span className="text-[#e8291c]">Login</span>
        </h1>
        <div className="title-bar" />
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className={input} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className={input} />
        <button disabled={loading} className="btn-red w-full py-3">{loading ? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  )
}