
import { useCart } from '@/store/cart'
import PriceTag from '@/components/PriceTag'
import Quantity from '@/components/Quantity'
import { Link } from 'react-router-dom'
import data from '@/data/products.json'
import ProductCard from '@/components/ProductCard'
export default function CartPage(){
  const { items, setQty, remove, clear } = useCart()
  const subtotal = items.reduce((a,b)=>a + b.price * b.qty, 0)
  const discount = 0
  const total = subtotal - discount
  const fbt = data.filter(p => !items.some(i => i.id === p.id)).slice(0,4)
  return (
    <div className="space-y-10 px-6 md:px-12">
      <div><h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
        {items.length === 0 ? (<div className="card p-8 text-center space-y-4"><p>Your cart is empty.</p><Link to="/shop" className="btn-primary">Shop products</Link></div>) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-8">
            <div className="space-y-4">{items.map(it => (
              <div key={it.id} className="card p-4 flex items-center gap-4">
                <img src={it.image} className="size-16 rounded-xl object-cover" />
                <div className="flex-1"><div className="font-medium">{it.name}</div><PriceTag value={it.price} /></div>
                <Quantity value={it.qty} onChange={(n)=>setQty(it.id, n)} />
                <button className="btn-soft" onClick={()=>remove(it.id)}>Remove</button>
              </div>))}
              <button className="btn-soft" onClick={clear}>Clear cart</button></div>
            <aside className="card p-4 h-max"><div className="space-y-2">
              <div className="flex justify-between"><span>Subtotal</span><PriceTag value={subtotal} /></div>
              <div className="flex justify-between"><span>Discount</span><PriceTag value={discount} /></div>
              <div className="flex justify-between font-semibold text-lg"><span>Total</span><PriceTag value={total} /></div>
              <Link to="/checkout" className="btn-primary w-full text-center">Checkout</Link></div>
            </aside>
          </div>)}
      </div>
      <section><h2 className="text-xl font-semibold mb-4">Frequently bought together</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{fbt.map(p => <ProductCard key={p.id} p={p} />)}</div></section>
    </div>
  )
}
