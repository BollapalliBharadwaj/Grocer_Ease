
import { create } from 'zustand'
import { storage } from './storage'
export type OrderItem = { id:string; name:string; price:number; image:string; qty:number }
export type Order = { id:string; createdAt:number; total:number; items: OrderItem[]; address:{line1:string; city:string; pin:string}; slot?:string; discount?:number; coupon?:string|null; eta?:string }
const KEY='orders:v1'
const initial = storage.get(KEY) || { orders: [] }
export const useOrders = create<{orders:Order[]; add:(o:Order)=>void}>((set,get)=>({
  orders: initial.orders,
  add:(o)=>{const orders=[o,...get().orders];set({orders});storage.set(KEY,{orders})}
}))
