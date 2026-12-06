import { Link } from 'react-router-dom'
import OrderStatus from '../components/OrderStatus'

export default function MyOrder() {
  const orderId = localStorage.getItem('lastOrderId')

  return (
    <div className="max-w-xl mx-auto px-6 py-12 text-center">
      <h1 className="font-display text-4xl font-bold mb-2">My Order</h1>
      {orderId ? (
        <OrderStatus orderId={orderId} />
      ) : (
        <>
          <p className="text-gray-500 mt-4">You haven't placed an order yet.</p>
          <Link to="/menu?table=1" className="btn-red px-7 py-3 inline-flex mt-6">Browse Menu</Link>
        </>
      )}
    </div>
  )
}