import { useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from '../context/AuthContext'

export default function Admin() {
  const { logout } = useAuth()
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(false)
  const tables = [1, 2, 3, 4, 5, 6]

  useEffect(() => {
    api.get('/stats')
      .then((res) => setStats(res.data))
      .catch(() => setError(true))
  }, [])

  const qrUrl = (table) =>
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
      `${window.location.origin}/menu?table=${table}`
    )}`

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button onClick={logout} className="text-sm text-gray-600 underline">Logout</button>
      </div>

      {error && <p className="text-red-600 mb-3">Could not load stats.</p>}

      {stats && (
        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-gray-500 text-sm">Orders today</p>
            <p className="text-3xl font-bold text-orange-600">{stats.ordersToday}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-gray-500 text-sm">Sales today</p>
            <p className="text-3xl font-bold text-orange-600">Rs. {stats.salesToday}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-gray-500 text-sm mb-1">Top dishes</p>
            {stats.topDishes?.length ? (
              <ol className="list-decimal ml-4">
                {stats.topDishes.map((d, i) => (
                  <li key={i}>{typeof d === 'string' ? d : `${d.name} (${d.count ?? d.qty ?? ''})`}</li>
                ))}
              </ol>
            ) : (
              <p className="text-gray-400">No data yet</p>
            )}
          </div>
        </div>
      )}

      <h2 className="text-xl font-semibold mb-3">Table QR codes</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {tables.map((t) => (
          <div key={t} className="bg-white rounded-xl shadow-sm p-4 text-center">
            <img src={qrUrl(t)} alt={`QR for table ${t}`} className="mx-auto" />
            <p className="font-semibold mt-2">Table {t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}