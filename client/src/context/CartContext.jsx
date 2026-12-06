import { createContext, useContext, useState } from 'react'

const CartContext = createContext()
export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const addItem = (item) => {
    const id = item._id || item.id
    setItems((prev) => {
      const found = prev.find((i) => i.id === id)
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { id, name: item.name, price: item.price, qty: 1 }]
    })
  }

  const removeItem = (id) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0)
    )
  }

  const clearCart = () => setItems([])
  const qtyOf = (id) => items.find((i) => i.id === id)?.qty || 0
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, qtyOf, total, count }}>
      {children}
    </CartContext.Provider>
  )
}