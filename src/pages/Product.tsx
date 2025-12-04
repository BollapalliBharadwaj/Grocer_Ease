
import { useParams, Link } from 'react-router-dom'
import data from '@/data/products.json'
import { useCart } from '@/store/cart'
import PriceTag from '@/components/PriceTag'
import RatingStars from '@/components/RatingStars'
import Quantity from '@/components/Quantity'
import ProductCard from '@/components/ProductCard'
import { useState, useMemo } from 'react'
export default function Product(){
  const { id } = useParams()
  const p:any = data.find((x:any)=>x.id===id)
  const add = useCart(s=>s.add)
  const [qty, setQty] = useState(1)
  const price = p?.salePercent ? Math.round(p.price * (1 - p.salePercent/100)) : p?.price
  const fbt = useMemo(()=> { if(!p) return []; const peers = data.filter((x:any)=> x.category === p.category && x.id !== p.id); return peers.slice(0,4) }, [p])
  if(!p) return <div>Not found</div>
  return (
    <div className="space-y-10 px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img src={p.images[0]} alt={p.name} className="w-full rounded-2xl object-cover" />
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold">{p.name}</h1>
          <RatingStars rating={p.rating} />
          <PriceTag value={price} original={p.salePercent ? p.price : undefined} />
          <div className="flex gap-2">{p.badges.map((b:string)=>(<span key={b} className="px-2 py-1 rounded-pill border text-xs">{b}</span>))}</div>
          <div className="space-y-2"><div>Nutrition: {p.nutrition.calories} kcal • {p.nutrition.protein}g protein</div><Quantity value={qty} onChange={setQty} /></div>
          <div className="flex gap-3"><button className="btn-primary" onClick={()=>add({id:p.id,name:p.name,price,image:p.images[0]}, qty)}>Add to Cart</button></div>
        </div>
      </div>
      <section id="fbt"><div className="flex items-center justify-between mb-4"><h2 className="text-xl font-semibold">Frequently bought together</h2><Link to="/shop" className="text-leaf">View all</Link></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{fbt.map((x:any)=> <ProductCard key={x.id} p={x} />)}</div></section>
    </div>
  )
}
