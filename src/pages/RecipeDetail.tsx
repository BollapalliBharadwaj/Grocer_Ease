
import { useParams } from 'react-router-dom'
import recipes from '@/data/recipes.json'
import products from '@/data/products.json'
import { useCart } from '@/store/cart'
function findProduct(q:string){ const ql=q.toLowerCase(); return products.find((p:any)=> p.name.toLowerCase().includes(ql)) || products.find((p:any)=> p.category.toLowerCase().includes(ql)) }
export default function RecipeDetail(){
  const { slug } = useParams()
  const r:any = recipes.find((x:any)=>x.slug===slug)
  const add = useCart(s=>s.add)
  if(!r) return <div className="px-6 md:px-12">Recipe not found</div>
  const mapped = r.ingredients.map((it:any)=> ({...it, product: findProduct(it.q)}))
  
  const addAll = () => {
    mapped.forEach((it: any) => {
      if (!it.product) return
      const p = it.product as any
      const qty = it.qty || 1
      // use the global cart store add() method
      add({ id: p.id, name: p.name, price: p.price, image: p.images?.[0] || '' }, qty)
    })
    alert('All ingredients added to cart')
  }

return (
    <div className="space-y-6 max-w-4xl px-6 md:px-12">
      <h1 className="text-2xl font-semibold">{r.title}</h1>
      <div className="prose dark:prose-invert"><h3>Procedure</h3><ol>{r.steps.map((s:string,i:number)=>(<li key={i}>{s}</li>))}</ol></div>
      <section><div className="flex items-center justify-between mb-3"><h3 className="text-xl font-semibold">Ingredients</h3><button className="btn-primary" onClick={addAll}>Add all to cart</button></div>
        <div className="grid md:grid-cols-2 gap-4">{mapped.map((it:any,i:number)=> (<div key={i} className="card p-3 flex items-center gap-3">
          <img src={it.product?.images?.[0]} className="size-16 rounded-xl object-cover" /><div className="flex-1"><div className="font-medium">{it.q}</div><div className="text-sm opacity-70">{it.product?.name || 'Closest match unavailable'}</div></div>
          {it.product && <button className="btn-soft" onClick={()=>{ const p=it.product; const price=p.salePercent? Math.round(p.price*(1-p.salePercent/100)):p.price; add({id:p.id,name:p.name,price,image:p.images[0]}, it.qty || 1) }}>Add</button>}
        </div>))}</div></section>
    </div>
  )
}
