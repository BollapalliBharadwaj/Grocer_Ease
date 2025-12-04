
import { useOrders } from '@/store/orders'
import { useCart } from '@/store/cart'
import PriceTag from '@/components/PriceTag'
export default function Orders(){
  const { orders } = useOrders()
  const add = useCart(s=>s.add)
  if(orders.length === 0){ return <div className="card p-8 text-center mx-6 md:mx-12">No orders yet. Place your first order at the Shop!</div> }
  return (
    <div className="space-y-4 px-6 md:px-12">
      <h1 className="text-2xl font-semibold">My Orders</h1>
      {orders.map((o:any) => (
        <div key={o.id} className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><div className="font-medium">{o.id}</div>
              <div className="text-sm opacity-70">{new Date(o.createdAt).toLocaleString()} • ETA {o.eta}</div>
              <div className="text-sm opacity-70">Address: {o.address.line1}, {o.address.city} - {o.address.pin}</div></div>
            <div className="flex items-center gap-4"><div className="text-right"><div className="text-xs opacity-70">Total</div><PriceTag value={o.total} /></div>
              <button className="btn-soft" onClick={()=>{o.items.forEach((it:any)=> add({id:it.id,name:it.name,price:it.price,image:it.image}, it.qty))}}>Reorder</button></div>
          </div>
        </div>
      ))}
    </div>
  )
}
