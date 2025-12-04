
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PriceTag from './PriceTag'
import RatingStars from './RatingStars'
import { useCart } from '@/store/cart'

export default function ProductCard({p}:{p:any}){
  const add = useCart(s=>s.add)
  const sale = typeof p.salePercent === 'number' && p.salePercent > 0
  const price = sale ? Math.round(p.price * (p.price>0 ? (1 - p.salePercent/100) : 1)) : p.price
  return (
    <motion.div whileHover={{ y:-4 }} className="card overflow-hidden relative">
      {sale && <div className="absolute left-3 top-3 bg-leaf text-white text-xs px-2 py-1 rounded-pill">SAVE {p.salePercent}%</div>}
      <Link to={`/product/${p.id}`} className="block">
        <img src={p.images?.[0]} alt={p.name} className="aspect-square w-full object-cover" />
      </Link>
      <div className="p-4 space-y-2">
        <Link to={`/product/${p.id}`} className="font-semibold hover:underline line-clamp-1">{p.name}</Link>
        <div className="flex items-center justify-between">
          <PriceTag value={price} original={sale ? p.price : undefined} />
          <RatingStars rating={p.rating || 4.2} />
        </div>
        <button className="btn-primary" onClick={()=>add({id:p.id,name:p.name,price,image:p.images?.[0]},1)}>Add to Cart</button>
      </div>
    </motion.div>
  )
}
