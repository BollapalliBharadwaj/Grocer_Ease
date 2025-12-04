
import data from '@/data/recipes.json'
import { Link } from 'react-router-dom'
export default function Recipes(){
  return (
    <div className="space-y-4 px-6 md:px-12">
      <h1 className="text-2xl font-semibold">Recipes</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {data.map((r:any) => (
          <Link key={r.slug} to={`/recipes/${r.slug}`} className="card p-4 hover:shadow-elev">
            <div className="font-semibold">{r.title}</div>
            <div className="opacity-70 text-sm">{r.time}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
