import OrderStatus from '../components/OrderStatus'
import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Flame, QrCode, UtensilsCrossed, ArrowDown, ShoppingBag, ChevronUp } from 'lucide-react'
import api from '../api'
import { useCart } from '../context/CartContext'
import MenuItemCard from '../components/MenuItemCard'
import Photo, { imgFor, emojiFor } from '../components/Photo'
import { INFO } from '../components/Navbar'

// Shown if the backend has no menu yet (or is offline)
const FALLBACK = [
  ['Burgers', 'Zinger Burger', 550], ['Burgers', 'Beef Burger', 650],
  ['Snacks', 'Club Sandwich', 500], ['Snacks', 'Fries', 250],
  ['Mains', 'Chicken Karahi', 1400], ['Mains', 'Biryani', 450],
  ['Drinks', 'Mint Margarita', 220], ['Drinks', 'Cold Drink', 120],
].map(([category, name, price], i) => ({ id: `fb-${i}`, category, name, price }))

// Descriptions and badges, matched by item name (edit freely)
const EXTRA = {
  'Zinger Burger': { badge: 'Hot', oldPrice: 650, reviews: 128, description: 'Crispy fried chicken fillet with lettuce, creamy mayo & a spicy kick in a toasted bun' },
  'Beef Burger': { badge: 'Best Seller', oldPrice: 750, reviews: 95, description: 'Juicy beef patty, melted cheese, caramelized onions, pickles & our special sauce' },
  'Club Sandwich': { badge: 'New', oldPrice: 600, reviews: 74, description: 'Triple-layer toasted sandwich with chicken, egg, fresh lettuce & tomato' },
  'Fries': { badge: 'Hot', oldPrice: 300, reviews: 210, description: 'Golden, crispy fries seasoned with a pinch of salt and served piping hot' },
  'Chicken Karahi': { badge: 'Chef\u2019s Pick', oldPrice: 1600, reviews: 88, description: 'Tender chicken slow-cooked in tomatoes, green chilli & ginger, served sizzling hot' },
  'Biryani': { badge: 'Best Seller', oldPrice: 550, reviews: 142, description: 'Fragrant, aromatic spiced rice layered and cooked fresh to order' },
  'Mint Margarita': { badge: 'New', oldPrice: 280, reviews: 56, description: 'Cool, refreshing blend of fresh mint & lemon, served over ice' },
  'Cold Drink': { badge: 'Best Seller', oldPrice: 150, reviews: 63, description: 'Ice-cold soft drink to wash it all down' },
}
const extraFor = (name) => EXTRA[Object.keys(EXTRA).find((k) => k.toLowerCase() === String(name).trim().toLowerCase())]

export default function Menu() {
  const [params] = useSearchParams()
  const table = params.get('table')
  const { hash } = useLocation()
  const { items: cart, count, total, clearCart } = useCart()

  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [placing, setPlacing] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [active, setActive] = useState('All')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    api.get('/menu').then((res) => setMenu(res.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 60)
    else window.scrollTo(0, 0)
  }, [hash])

  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])

  const items = (menu.length ? menu : FALLBACK).map((m) => ({ ...extraFor(m.name), ...m }))
  const categories = [...new Set(items.map((i) => i.category))]
  const shown = active === 'All' ? items : items.filter((i) => i.category === active)
  const names = items.map((i) => i.name)

  const pickCategory = (c) => {
    setActive(c)
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  const placeOrder = async () => {
  if (!table) return toast.error('Scan the QR code on your table to place an order')
  setPlacing(true)
  try {
    const res = await api.post('/orders', {
      table: Number(table),
      items: cart.map((i) => ({ name: i.name, price: i.price, qty: i.qty })),
    })
    setOrderId(res.data._id)
    localStorage.setItem('lastOrderId', res.data._id)
    clearCart()
    setPlaced(true)
  } catch {
    toast.error('Could not place order. Try again.')
  } finally {
    setPlacing(false)
  }
}

   if (placed) {
  return (
    <div className="max-w-md mx-auto mt-20 card-soft p-10 text-center">
      <div className="text-5xl mb-2">✅</div>
      <h2 className="font-display text-3xl font-bold">Order placed!</h2>
      <p className="text-gray-500 mt-2">We are preparing your food for table {table}.</p>
      {orderId && <OrderStatus orderId={orderId} />}
      <button onClick={() => setPlaced(false)} className="btn-red mt-6 px-8 py-3">Order more</button>
    </div>
  )
}

  return (
    <div className="pb-24">
      {/* HERO */}
      <section id="home" className="scroll-mt-28 overflow-hidden" style={{ background: 'linear-gradient(180deg,#fdeee4 0%,#fdf6f0 100%)' }}>
        <div className="max-w-[1680px] mx-auto px-6 pt-16 pb-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-3 bg-white rounded-full pl-2 pr-7 py-2 shadow-sm font-semibold">
              <span className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                style={{ background: 'linear-gradient(135deg,#e8291c,#f5a623)' }}><QrCode size={18} /></span>
              {table ? `Table ${table} - scan, order & enjoy` : 'Scan the QR code on your table to order'}
            </span>
            <h1 className="font-display font-bold text-6xl md:text-7xl xl:text-[7rem] leading-[1.1] mt-9">
              Delicious <span className="text-[#e8291c]">Good Food</span> for Every Moment
            </h1>
            <p className="text-gray-500 text-xl leading-relaxed mt-7 max-w-2xl">
              Fresh flavours made to order. Browse the menu, add your favourites and send your order straight to the kitchen - right from your table.
            </p>
            <div className="flex items-center gap-7 mt-10 flex-wrap">
              <a href="#menu" className="btn-red px-10 py-5 text-lg"><UtensilsCrossed size={20} /> Explore Menu</a>
              <a href="#categories" className="flex items-center gap-4 font-semibold">
                <span className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-[#e8291c]"><ArrowDown size={20} /></span>
                Browse Categories
              </a>
            </div>
            <div className="flex mt-14 flex-wrap gap-y-6">
              {[[items.length, 'Menu Items'], [categories.length, 'Categories'], ['100%', 'Made Fresh']].map(([n, l], i) => (
                <div key={l} className={`pr-8 ${i ? 'pl-8 border-l border-gray-200' : ''}`}>
                  <p className="font-display text-4xl font-bold">{n}</p>
                  <p className="text-xs tracking-[.15em] text-gray-400 uppercase mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center py-10">
            <div className="relative w-[300px] h-[300px] sm:w-[460px] sm:h-[460px] xl:w-[600px] xl:h-[600px]">
              <div className="absolute -inset-8 rounded-full bg-[#fff0d9]" />
              <img src="/images/banner-img.jpg" alt="Our signature burger" className="relative w-full h-full rounded-full object-cover shadow-2xl" />
              <div className="absolute -left-6 sm:-left-14 top-8 bg-white rounded-2xl shadow-xl px-6 py-5 flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-red-50 text-[#e8291c] flex items-center justify-center"><Flame size={22} /></span>
                <div><p className="font-bold text-lg">Hot &amp; Fresh</p><p className="text-sm text-gray-400">Made to order</p></div>
              </div>
              <div className="absolute -right-4 sm:-right-12 top-1/2 bg-white rounded-2xl shadow-xl px-6 py-5 flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-emerald-50 text-[#2d6a4f] flex items-center justify-center"><QrCode size={22} /></span>
                <div><p className="font-bold text-lg">Scan &amp; Order</p><p className="text-sm text-gray-400">From your table</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RED STRIP WITH ALL ITEMS */}
      <div className="bg-[#e8291c] text-white overflow-hidden py-5">
        <div className="flex w-max marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {[...names, ...names].map((t, i) => (
                <span key={i} className="flex items-center gap-4 px-7 font-medium text-xl whitespace-nowrap">
                  <span className="w-3 h-3 rounded-full bg-white/70" /> {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section id="categories" className="max-w-[1680px] mx-auto px-6 pt-28 pb-20 scroll-mt-24">
        <div className="text-center mb-14">
          <p className="font-script text-3xl text-[#e8291c]">What We Offer</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mt-1">Browse by <span className="text-[#e8291c]">Category</span></h2>
          <div className="title-bar" />
          <p className="text-gray-500 mt-6 max-w-lg mx-auto text-lg leading-relaxed">Pick a category and we&rsquo;ll take you straight to the dishes.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[['All', 'All Items', items.length, items[0]], ...categories.map((c) => {
            const list = items.filter((i) => i.category === c)
            return [c, c, list.length, list[0]]
          })].map(([key, name, n, first]) => (
            <button key={key} onClick={() => pickCategory(key)}
              className={`card-soft py-10 px-4 flex flex-col items-center transition hover:-translate-y-1 border-2 ${
                active === key ? 'border-[#e8291c] shadow-[0_12px_30px_rgba(232,41,28,.2)]' : 'border-transparent'}`}>
              <Photo src={first && imgFor(first)} emoji={emojiFor(key === 'All' ? first?.category : key)}
                className="w-36 h-36 rounded-full" emojiClass="text-6xl" />
              <p className="font-semibold text-lg mt-6">{name}</p>
              <p className="text-gray-400">{n} items</p>
            </button>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="max-w-[1680px] mx-auto px-6 py-20 scroll-mt-24">
        <div className="text-center mb-12">
          <p className="font-script text-3xl text-[#e8291c]">What&rsquo;s Cooking</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mt-1">Our Delicious <span className="text-[#e8291c]">Menu</span></h2>
          <div className="title-bar" />
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {['All', ...categories].map((c) => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-8 py-3.5 rounded-full font-medium text-lg transition ${
                active === c ? 'btn-red' : 'bg-white border-2 border-gray-100 hover:text-[#e8291c]'}`}>{c}</button>
          ))}
        </div>
        {loading && <p className="text-center text-gray-500 mb-6">Loading menu...</p>}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => <MenuItemCard key={item._id || item.id} item={item} />)}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#1a1a1a] text-white mt-16 scroll-mt-24">
        <div className="max-w-[1680px] mx-auto px-6 py-14 flex flex-wrap gap-10 justify-between items-center">
          <div>
            <p className="font-display text-4xl font-bold">Table <span className="text-[#e8291c]">Tab</span></p>
            <p className="text-white/50 mt-2">{INFO.phone} · {INFO.email}</p>
            <p className="text-white/50">{INFO.address}</p>
          </div>
         <div className="flex gap-8 text-white/70">
  <Link to="/my-order" className="hover:text-white">My Order</Link>
  <Link to="/login?as=kitchen" className="hover:text-white">Staff Login</Link>
  <Link to="/login?as=admin" className="hover:text-white">Admin Login</Link>
</div>
        </div>
      </footer>

      {count > 0 && (
        <div className="fixed bottom-5 left-4 right-4 max-w-xl mx-auto btn-red p-3 pl-7 z-40 justify-between">
          <span className="font-semibold flex items-center gap-2"><ShoppingBag size={18} /> {count} items · Rs. {total}</span>
          <button onClick={placeOrder} disabled={placing}
            className="bg-white text-[#e8291c] px-7 py-3 rounded-full font-bold disabled:opacity-60">
            {placing ? 'Placing...' : 'Place Order'}
          </button>
        </div>
      )}

      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
          className="btn-red fixed bottom-24 right-6 w-14 h-14 z-30"><ChevronUp size={26} /></button>
      )}
    </div>
  )
}