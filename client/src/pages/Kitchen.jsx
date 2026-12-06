import { useEffect, useState } from 'react'
import api from '../api'
import OrderCard from '../components/OrderCard'

export default function Kitchen() {
  const [orders, setOrders] = useState([])
  const [error, setError] = useState(false)

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders')
      setOrders(res.data)
      setError(false)
    } catch {
      setError(true)
    }
  }

  useEffect(() => {
    fetchOrders()
    const timer = setInterval(fetchOrders, 4000)
    return () => clearInterval(timer)
  }, [])

  const updateStatus = async (id, status) => {
    setOrders((prev) => prev.map((o) => ((o._id || o.id) === id ? { ...o, status } : o)))
    try {
      await api.patch(`/orders/${id}/status`, { status })
    } catch {
      setError(true)
    }
  }

  const active = orders.filter((o) => o.status !== 'ready')
  const done = orders.filter((o) => o.status === 'ready')

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Kitchen Queue</h1>
      {error && <p className="text-red-600 mb-3">Could not reach the backend.</p>}
      {active.length === 0 && !error && <p className="text-gray-500">No active orders.</p>}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {active.map((o) => <OrderCard key={o._id || o.id} order={o} onStatus={updateStatus} />)}
      </div>

      {done.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mt-8 mb-3">Ready</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 opacity-70">
            {done.map((o) => <OrderCard key={o._id || o.id} order={o} onStatus={updateStatus} />)}
          </div>
        </>
      )}
    </div>
  )
}