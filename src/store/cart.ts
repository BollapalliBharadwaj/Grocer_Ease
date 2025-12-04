
import { create } from 'zustand'
import { storage } from './storage'
export type CartItem = { id: string; name: string; price: number; image: string; qty: number }
type State = { items: CartItem[] }
type Actions = { add:(item:Omit<CartItem,'qty'>,qty?:number)=>void; remove:(id:string)=>void; setQty:(id:string,qty:number)=>void; clear:()=>void }
const KEY='cart:v1'
const initial = storage.get(KEY) || { items: [] }
export const useCart = create<State & Actions>((set,get)=>({
  ...initial,
  add:(item,qty=1)=>{const items=[...get().items];const i=items.findIndex(x=>x.id===item.id);if(i>=0)items[i].qty+=qty;else items.push({...item,qty});set({items});storage.set(KEY,{items});try{window.dispatchEvent(new CustomEvent('added-to-cart',{detail:{name:item.name}}))}catch{}},
  remove:(id)=>{const items=get().items.filter(i=>i.id!==id);set({items});storage.set(KEY,{items})},
  setQty:(id,qty)=>{const items=get().items.map(i=>i.id===id?{...i,qty}:i);set({items});storage.set(KEY,{items})},
  clear:()=>{set({items:[]});storage.set(KEY,{items:[]})}
}))
