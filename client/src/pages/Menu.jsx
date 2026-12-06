import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'
import { useCart } from '../context/CartContext'
import MenuItemCard from '../components/MenuItemCard'

export default function Menu() {
  const [params] = useSearchParams()
  const table = params.get('table')
  const { items, count, total, clearCart } = useCart()

  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [placing, setPlacing] = useState(false)
  const [placed, setPlaced] = useState(false)

  useEffect(() => {
    api.get('/menu')
      .then((res) => setMenu(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const placeOrder = async () => {
    setPlacing(true)
    try {
      await api.post('/orders', {
        table: Number(table),
        items: items.map((i) => ({ name: i.name, price: i.price, qty: i.qty })),
      })
      clearCart()
      setPlaced(true)
    } catch {
      toast.error('Could not place order. Try again.')
    } finally {
      setPlacing(false)
    }
  }

  if (!table) return <p className="p-8 text-center">Please scan the QR code on your table.</p>

  if (placed) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold">Order placed! ✅</h2>
        <p className="text-gray-600 mt-2">The kitchen is preparing your food for table {table}.</p>
        <button onClick={() => setPlaced(false)} className="mt-6 bg-orange-600 text-white px-6 py-3 rounded-xl">
          Order more
        </button>
      </div>
    )
  }

  const categories = [...new Set(menu.map((m) => m.category))]

  return (
    <div className="max-w-xl mx-auto p-4 pb-28">
      <h1 className="text-2xl font-bold">Menu</h1>
      <p className="text-gray-500 mb-4">Table {table}</p>

      {loading && <p>Loading menu...</p>}
      {error && <p className="text-red-600">Could not load the menu. Is the backend running?</p>}

      {categories.map((cat) => (
        <section key={cat} className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">{cat}</h2>
          <div className="space-y-2">
            {menu.filter((m) => m.category === cat).map((item) => (
              <MenuItemCard key={item._id || item.id} item={item} />
            ))}
          </div>
        </section>
      ))}

      {count > 0 && (
        <div className="fixed bottom-4 left-4 right-4 max-w-xl mx-auto bg-orange-600 text-white rounded-xl shadow-lg p-4 flex items-center justify-between">
          <span className="font-semibold">{count} items · Rs. {total}</span>
          <button onClick={placeOrder} disabled={placing} className="bg-white text-orange-600 px-4 py-2 rounded-lg font-bold disabled:opacity-60">
            {placing ? 'Placing...' : 'Place Order'}
          </button>
        </div>
      )}
    </div>
  )
}