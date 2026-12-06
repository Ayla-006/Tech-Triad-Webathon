import { Link, useLocation } from 'react-router-dom'
import { UtensilsCrossed, ShoppingBag, Phone, Mail, MapPin, Flame } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// Change these to your real details
export const INFO = {
  phone: '+92 300 0000000',
  email: 'hello@tabletab.com',
  address: '42 Flavor Street, Food Town',
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg"
        style={{ background: 'linear-gradient(135deg,#e8291c,#f5a623)' }}>
        <UtensilsCrossed size={24} />
      </span>
      <span className="leading-tight">
        <span className="font-display text-3xl font-bold block text-[#1a1a1a]">Table <span className="text-[#e8291c]">Tab</span></span>
        <span className="text-[10px] tracking-[.3em] text-gray-400 block">GOOD FOOD &amp; RESTAURANT</span>
      </span>
    </Link>
  )
}

const links = [['Home', '#home'], ['Categories', '#categories'], ['Menu', '#menu'], ['Contact', '#contact']]

export default function Navbar() {
  const { token, role, logout } = useAuth()
  const { pathname, search, hash } = useLocation()
  const q = pathname === '/menu' && search ? search : '?table=1'
  const to = (h) => ({ pathname: '/menu', search: q, hash: h })

  return (
    <>
      <div className="hidden md:block bg-[#111] text-white text-[15px]">
        <div className="max-w-[1680px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8 text-white/90">
            <span className="flex items-center gap-2"><Phone size={16} className="text-[#f5a623]" /> {INFO.phone}</span>
            <span className="flex items-center gap-2"><Mail size={16} className="text-[#f5a623]" /> {INFO.email}</span>
            <span className="flex items-center gap-2"><MapPin size={16} className="text-[#f5a623]" /> {INFO.address}</span>
          </div>
          <span className="bg-[#e8291c] rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide flex items-center gap-2">
            <Flame size={13} /> SCAN, ORDER &amp; ENJOY!
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div className="max-w-[1680px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Logo />
          <nav className="hidden md:flex items-center gap-10">
            {links.map(([text, h]) => {
              const active = pathname === '/menu' && (hash === h || (!hash && h === '#home'))
              return (
                <Link key={text} to={to(h)} className="relative py-2 text-[17px] font-medium hover:text-[#e8291c] transition">
                  {text}
                  {active && <span className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-14 h-[3px] rounded bg-[#e8291c]" />}
                </Link>
              )
            })}
          </nav>
          <div className="flex items-center gap-5">
  {!token && <Link to="/my-order" className="font-medium hover:text-[#e8291c]">My Order</Link>}
  {token && <Link to="/kitchen" className="font-medium hover:text-[#e8291c]">Kitchen</Link>}
  {token && role === 'owner' && <Link to="/admin" className="font-medium hover:text-[#e8291c]">Dashboard</Link>}
  {token && (
    <span className="text-xs font-semibold bg-gray-100 rounded-full px-3 py-1">
      {role === 'owner' ? 'Admin' : 'Kitchen Staff'}
    </span>
  )}
  {token ? (
    <button onClick={logout} className="font-medium hover:text-[#e8291c]">Logout</button>
  ) : (
    <>
      <Link to="/login?as=kitchen" className="text-sm font-medium hover:text-[#e8291c]">Staff Login</Link>
      <Link to="/login?as=admin" className="text-sm font-medium hover:text-[#e8291c]">Admin Login</Link>
    </>
  )}
  <Link to={to('#menu')} className="btn-red px-7 py-4"><ShoppingBag size={18} /> Order Now</Link>
</div>
        </div>
      </header>
    </>
  )
}