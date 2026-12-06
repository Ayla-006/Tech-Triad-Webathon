import { Plus, Minus } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function MenuItemCard({ item }) {
  const { addItem, removeItem, qtyOf } = useCart()
  const id = item._id || item.id
  const qty = qtyOf(id)

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
      <div>
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-orange-600 font-medium">Rs. {item.price}</p>
      </div>

      {qty === 0 ? (
        <button onClick={() => addItem(item)} className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium">
          Add
        </button>
      ) : (
        <div className="flex items-center gap-3">
          <button onClick={() => removeItem(id)} className="bg-gray-200 p-2 rounded-full"><Minus size={16} /></button>
          <span className="font-bold w-4 text-center">{qty}</span>
          <button onClick={() => addItem(item)} className="bg-orange-600 text-white p-2 rounded-full"><Plus size={16} /></button>
        </div>
      )}
    </div>
  )
}