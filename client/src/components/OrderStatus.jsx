import { useEffect, useState } from 'react'
import api from '../api'

const steps = [
  { key: 'new', label: 'Order received' },
  { key: 'preparing', label: 'Being prepared' },
  { key: 'ready', label: 'Ready to serve' },
]

export default function OrderStatus({ orderId }) {
  const [order, setOrder] = useState(null)

  useEffect(() => {
    let stop = false
    const load = async () => {
      try {
        const res = await api.get(`/orders/${orderId}`)
        if (!stop) setOrder(res.data)
      } catch {
        /* keep last status */
      }
    }
    load()
    const timer = setInterval(load, 4000)
    return () => { stop = true; clearInterval(timer) }
  }, [orderId])

  if (!order) return <p className="text-gray-500 mt-4">Loading your order...</p>
  const current = steps.findIndex((s) => s.key === order.status)

  return (
    <div className="mt-6 max-w-sm mx-auto text-left bg-white rounded-2xl shadow p-5">
      <p className="font-semibold mb-3">Your order (Table {order.table})</p>
      <ul className="text-sm text-gray-600 mb-4">
        {order.items.map((i, idx) => <li key={idx}>{i.qty} × {i.name}</li>)}
      </ul>
      <div className="space-y-2">
        {steps.map((s, idx) => (
          <div key={s.key} className={`flex items-center gap-3 ${idx <= current ? 'font-semibold text-[#2d6a4f]' : 'text-gray-400'}`}>
            <span className={`w-4 h-4 rounded-full ${idx <= current ? 'bg-[#2d6a4f]' : 'bg-gray-200'}`} />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  )
}