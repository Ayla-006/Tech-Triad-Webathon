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
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <p className="font-script text-2xl text-[#e8291c]">Live Orders</p>
        <h1 className="font-display text-4xl font-bold">Kitchen <span className="text-[#e8291c]">Queue</span></h1>
        <div className="title-bar" />
      </div>

      {error && <p className="text-red-600 mb-3 text-center">Could not reach the backend.</p>}
      {active.length === 0 && !error && <p className="text-gray-500 text-center">No active orders.</p>}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {active.map((o) => <OrderCard key={o._id || o.id} order={o} onStatus={updateStatus} />)}
      </div>

      {done.length > 0 && (
        <>
          <h2 className="font-display text-2xl font-semibold mt-12 mb-4">Ready</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 opacity-70">
            {done.map((o) => <OrderCard key={o._id || o.id} order={o} onStatus={updateStatus} />)}
          </div>
        </>
      )}
    </div>
  )
}