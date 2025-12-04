
import { currency } from '@/lib/utils'
export default function PriceTag({value, original}:{value:number; original?:number}){
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-semibold">{currency(value)}</span>
      {typeof original==='number' && original>value ? <span className="text-sm line-through opacity-60">{currency(original)}</span> : null}
    </div>
  )
}
