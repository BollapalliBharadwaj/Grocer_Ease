
import data from '@/data/products.json'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function uniqueBy(arr:any[], key:(x:any)=>string){
  const seen = new Set<string>(); const out:any[] = []
  for(const x of arr){ const k = key(x); if(seen.has(k)) continue; seen.add(k); out.push(x) }
  return out
}

export default function Home(){
  const categories = Array.from(new Set(data.map((p:any)=>p.category)))
  const rep: Record<string, any> = {}; data.forEach((p:any)=> { if(!rep[p.category]) rep[p.category]=p })
  const featured = uniqueBy(data, (p:any)=>p.name).slice(0, 16)

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden w-full">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.8}}
          className="absolute inset-0 bg-gradient-to-tr from-leaf/20 via-lime/20 to-sky/40" />
        <div className="relative w-full flex flex-col items-start px-6 md:px-12 py-16 md:py-24 min-h-[48vh]">
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight max-w-5xl">
            Daily-fresh <span className="text-leaf">groceries</span>, delivered fast
          </h1>
          <p className="mt-4 text-xl opacity-90 max-w-3xl">Handpicked produce, dairy & staples — crisp, clean, and right on time.</p>
          <div className="mt-8"><Link to="/shop" className="btn-primary text-lg px-6 py-3">Shop Now</Link></div>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <h2 className="text-2xl font-semibold mb-4">Browse by category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {categories.map(cat => {
            const p:any = rep[cat]
            const maxSale = Math.max(0, ...data.filter((x:any)=>x.category===cat).map((x:any)=>x.salePercent||0))
            return (
              <Link to={`/shop?category=${encodeURIComponent(cat)}`} key={cat} className="card p-3 hover:shadow-elev transition relative">
                <img src={p?.images?.[0]} className="h-28 md:h-32 w-full object-cover rounded-xl" />
                <div className="mt-3 font-medium">{cat.split(',')[0]}</div>
                {maxSale>0 && <div className="absolute left-3 top-3 bg-white/90 text-forest text-xs px-2 py-1 rounded-pill">UP TO {maxSale}% OFF</div>}
              </Link>
            )
          })}
        </div>
      </section>

      <section className="px-6 md:px-12">
        <h2 className="text-2xl font-semibold mb-4">Popular products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((p:any) => (
            <Link key={p.id} to={`/product/${p.id}`} className="card overflow-hidden hover:shadow-elev">
              <img src={p.images[0]} className="aspect-square w-full object-cover" />
              <div className="p-3 text-sm font-medium line-clamp-1">{p.name}</div>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center"><Link to="/shop" className="btn-soft">View more</Link></div>
      </section>
    </div>
  )
}
