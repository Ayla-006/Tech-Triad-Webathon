const styles = {
  new: 'border-red-500 bg-red-50',
  preparing: 'border-yellow-500 bg-yellow-50',
  ready: 'border-green-500 bg-green-50',
}
const next = { new: 'preparing', preparing: 'ready' }
const label = { new: 'Start Preparing', preparing: 'Mark Ready' }

export default function OrderCard({ order, onStatus }) {
  const id = order._id || order.id
  const time = new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={`border-l-8 rounded-xl p-4 shadow-sm ${styles[order.status] || ''}`}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-2xl font-bold">Table {order.table}</h3>
        <span className="text-sm text-gray-500">{time}</span>
      </div>
      <ul className="mb-3">
        {order.items.map((i, idx) => (
          <li key={idx} className="text-lg">{i.qty} × {i.name}</li>
        ))}
      </ul>
      <div className="flex justify-between items-center">
        <span className="uppercase text-sm font-bold">{order.status}</span>
        {next[order.status] && (
          <button onClick={() => onStatus(id, next[order.status])} className="bg-gray-900 text-white px-4 py-2 rounded-lg">
            {label[order.status]}
          </button>
        )}
      </div>
    </div>
  )
}