
import { useMemo, useState } from 'react'
import data from '@/data/products.json'
import ProductCard from '@/components/ProductCard'
import { useSearchParams } from 'react-router-dom'
export default function Shop(){
  const [q, setQ] = useState('')
  const [min, setMin] = useState(0)
  const [max, setMax] = useState(999999)
  const [sort, setSort] = useState('pop')
  const [params] = useSearchParams()
  const initialCategory = params.get('category') || ''
  const [cat, setCat] = useState(initialCategory)
  const [brand, setBrand] = useState('')
  const [minDiscount, setMinDiscount] = useState(0)
  const categories = Array.from(new Set(data.map(p=>p.category))).sort()
  const brands = Array.from(new Set(data.filter(p => !cat || p.category === cat).map(p=>p.brand || ''))).filter(Boolean).sort()
  const results = useMemo(()=>{
    let items = data.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    if (cat) items = items.filter(p => p.category === cat)
    if (brand) items = items.filter(p => (p.brand||'') === brand)
    items = items.filter(p => p.price >= min && p.price <= max)
    items = items.filter(p => (p.salePercent || 0) >= minDiscount)
    if (sort === 'price-asc') items.sort((a,b)=>a.price-b.price)
    if (sort === 'price-desc') items.sort((a,b)=>b.price-a.price)
    if (sort === 'newest') items = items.slice().reverse()
    return items
  }, [q, min, max, sort, cat, brand, minDiscount])
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px,1fr] gap-8 px-6 md:px-12">
      <aside className="card p-4 h-max sticky top-24 space-y-4">
        <input placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} className="w-full rounded-xl border px-3 py-2 bg-white dark:bg-slate-800" />
        <div><label className="text-sm">Category</label>
          <select className="w-full mt-1 rounded-xl border px-3 py-2 bg-white dark:bg-slate-800" value={cat} onChange={e=>{setCat(e.target.value); setBrand('')}}>
            <option value="">All</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}
          </select></div>
        <div><label className="text-sm">Brand</label>
          <select className="w-full mt-1 rounded-xl border px-3 py-2 bg-white dark:bg-slate-800" value={brand} onChange={e=>setBrand(e.target.value)}>
            <option value="">All</option>{brands.map(b=><option key={b} value={b}>{b}</option>)}
          </select></div>
        <div className="flex gap-2">
          <input type="number" placeholder="Min ₹" className="w-full rounded-xl border px-3 py-2 bg-white dark:bg-slate-800" value={min} onChange={e=>setMin(Number(e.target.value||0))} />
          <input type="number" placeholder="Max ₹" className="w-full rounded-xl border px-3 py-2 bg-white dark:bg-slate-800" value={max} onChange={e=>setMax(Number(e.target.value||999999))} />
        </div>
        <div><label className="text-sm">Min Discount (%)</label>
          <input type="range" min={0} max={40} value={minDiscount} onChange={e=>setMinDiscount(Number(e.target.value))} className="w-full" />
          <div className="text-sm opacity-70">{minDiscount}%+</div>
        </div>
        <div><label className="text-sm">Sort</label>
          <select className="w-full mt-1 rounded-xl border px-3 py-2 bg-white dark:bg-slate-800" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="pop">Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select></div>
      </aside>
      <section>
        <h1 className="text-2xl font-semibold mb-4">Shop</h1>
        {results.length === 0 ? (<div className="card p-8 text-center">No results. Try widening your filters.</div>) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">{results.map(p => <ProductCard key={p.id} p={p} />)}</div>
        )}
      </section>
    </div>
  )
}
