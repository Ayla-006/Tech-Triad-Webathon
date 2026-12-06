import { Clock } from 'lucide-react'

const styles = {
  new: 'border-[#e8291c] bg-red-50',
  preparing: 'border-[#f5a623] bg-amber-50',
  ready: 'border-[#2d6a4f] bg-emerald-50',
}
const pill = {
  new: 'bg-[#e8291c] text-white',
  preparing: 'bg-[#f5a623] text-black',
  ready: 'bg-[#2d6a4f] text-white',
}
const next = { new: 'preparing', preparing: 'ready' }
const label = { new: 'Start Preparing', preparing: 'Mark Ready' }

export default function OrderCard({ order, onStatus }) {
  const id = order._id || order.id
  const time = new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={`border-l-8 rounded-2xl p-5 shadow-[0_10px_30px_rgba(60,20,10,.07)] ${styles[order.status] || 'bg-white'}`}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-display text-2xl font-bold">Table {order.table}</h3>
        <span className="text-sm text-gray-500 flex items-center gap-1"><Clock size={14} /> {time}</span>
      </div>
      <ul className="mb-4 space-y-1">
        {order.items.map((i, idx) => (
          <li key={idx} className="text-lg"><b className="text-[#e8291c]">{i.qty}×</b> {i.name}</li>
        ))}
      </ul>
      <div className="flex justify-between items-center">
        <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${pill[order.status] || 'bg-gray-200'}`}>
          {order.status}
        </span>
        {next[order.status] && (
          <button onClick={() => onStatus(id, next[order.status])} className="btn-red px-5 py-2 text-sm">
            {label[order.status]}
          </button>
        )}
      </div>
    </div>
  )
}