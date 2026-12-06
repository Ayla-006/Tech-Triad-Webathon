import { useState } from 'react'
import { Plus, Minus, Star, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import Photo, { imgFor, emojiFor } from './Photo'

const badgeStyle = (b) => b === 'New' ? 'bg-[#2d6a4f] text-white' : b === 'Best Seller' ? 'bg-[#e8291c] text-white' : 'bg-[#f5a623] text-black'

export default function MenuItemCard({ item }) {
  const { addItem, removeItem, qtyOf } = useCart()
  const [liked, setLiked] = useState(false)
  const id = item._id || item.id
  const qty = qtyOf(id)

  return (
    <div className="card-soft overflow-hidden flex flex-col">
      <div className="relative aspect-[5/3]">
        <Photo src={imgFor(item)} emoji={emojiFor(item.category)} className="w-full h-full" emojiClass="text-7xl" />
        {item.badge && (
          <span className={`absolute top-5 left-5 text-sm font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 ${badgeStyle(item.badge)}`}>
            <Star size={14} fill="currentColor" /> {item.badge}
          </span>
        )}
        <button onClick={() => setLiked(!liked)} aria-label="Favourite"
          className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-sm">
          <Heart size={22} className={liked ? 'text-[#e8291c]' : 'text-gray-400'} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-7 flex flex-col flex-1">
        <span className="text-sm font-semibold tracking-[.2em] text-[#f5a623] uppercase">{item.category}</span>
        <h3 className="font-display text-[26px] font-semibold mt-2 leading-tight">{item.name}</h3>
        {item.description && <p className="text-gray-400 mt-3 leading-relaxed line-clamp-2">{item.description}</p>}

        <div className="flex items-end justify-between mt-auto pt-6">
          <div>
            <p className="font-display text-3xl font-bold text-[#e8291c] flex items-baseline gap-3">
              Rs. {item.price}
              {item.oldPrice && <span className="font-display text-base font-normal text-gray-300 line-through">Rs. {item.oldPrice}</span>}
            </p>
            {item.reviews && (
              <p className="flex items-center gap-1.5 text-gray-400 mt-1">
                <Star size={18} className="text-[#f5a623]" fill="currentColor" /> ({item.reviews})
              </p>
            )}
          </div>
          {qty === 0 ? (
            <button onClick={() => addItem(item)} aria-label={`Add ${item.name}`} className="btn-red w-14 h-14"><Plus size={26} /></button>
          ) : (
            <div className="flex items-center gap-3">
              <button onClick={() => removeItem(id)} aria-label="Remove one"
                className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Minus size={18} /></button>
              <span className="font-bold text-lg w-6 text-center">{qty}</span>
              <button onClick={() => addItem(item)} aria-label="Add one" className="btn-red w-11 h-11"><Plus size={18} /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}