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
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="font-script text-2xl text-[#e8291c]">Overview</p>
          <h1 className="font-display text-4xl font-bold">Dash<span className="text-[#e8291c]">board</span></h1>
        </div>
        <button onClick={logout} className="bg-white shadow-sm border border-gray-100 px-5 py-2 rounded-full text-sm font-medium hover:text-[#e8291c]">
          Logout
        </button>
      </div>

      {error && <p className="text-red-600 mb-3">Could not load stats.</p>}

      {stats && (
        <div className="grid gap-5 sm:grid-cols-3 mb-12">
          <div className="card-soft p-6">
            <p className="text-gray-400 text-sm">Orders today</p>
            <p className="font-display text-4xl font-bold text-[#e8291c]">{stats.ordersToday}</p>
          </div>
          <div className="card-soft p-6">
            <p className="text-gray-400 text-sm">Sales today</p>
            <p className="font-display text-4xl font-bold text-[#e8291c]">Rs. {stats.salesToday}</p>
          </div>
          <div className="card-soft p-6">
            <p className="text-gray-400 text-sm mb-1">Top dishes</p>
            {stats.topDishes?.length ? (
              <ol className="list-decimal ml-4 font-medium">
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

      <div className="text-center mb-6">
        <p className="font-script text-xl text-[#e8291c]">Print &amp; place</p>
        <h2 className="font-display text-3xl font-bold">Table <span className="text-[#e8291c]">QR Codes</span></h2>
        <div className="title-bar" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        {tables.map((t) => (
          <div key={t} className="card-soft p-5 text-center">
            <img src={qrUrl(t)} alt={`QR for table ${t}`} className="mx-auto rounded-lg" />
            <p className="font-display text-lg font-semibold mt-3">Table {t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}