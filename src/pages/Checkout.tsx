
import { useState, useMemo, useEffect } from 'react'
import Modal from '@/components/Modal'
import FuturePulse from '@/components/FuturePulse'
import MoneyBurst from '@/components/MoneyBurst'
import { useCart } from '@/store/cart'
import { useOrders } from '@/store/orders'
import { Link } from 'react-router-dom'
import PriceTag from '@/components/PriceTag'
import coupons from '@/data/coupons.json'
import { motion, AnimatePresence } from 'framer-motion'

function tomorrow(){
  const t = new Date();
  t.setDate(t.getDate() + 1);
  return t.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function Checkout(){
  const [savedOpen,setSavedOpen]=useState(false)
  const [savedAmt,setSavedAmt]=useState(0)

  const [line1,setLine1]=useState('')
  const [city,setCity]=useState('')
  const [pin,setPin]=useState('')
  const [slot,setSlot]=useState('Today 6–9 PM')
  const [coupon,setCoupon]=useState('')
  const [open,setOpen]=useState(false)

  const cart=useCart()
  const addOrder=useOrders(s=>s.add)

  useEffect(()=>{ const saved=localStorage.getItem('appliedCoupon'); if(saved) setCoupon(saved) },[])

  const subtotal=useMemo(()=> cart.items.reduce((a,b)=>a+b.price*b.qty,0),[cart.items])
  const applied=useMemo(()=>{
    const code=coupon.trim().toUpperCase()
    const c=(coupons as any).find((x:any)=>x.code===code)
    if(!c) return null
    if(subtotal<c.min) return null
    return c
  },[coupon,subtotal])

  const discount=useMemo(()=> applied? (applied.type==='flat'? applied.value : Math.round(subtotal*(applied.value/100))) : 0, [applied, subtotal])
  const total=Math.max(0, subtotal-discount)
  const valid = line1.trim().length>3 && city.trim().length>2 && /^\d{6}$/.test(pin.trim())

  const onPlace=()=>{
    if(!valid) return
    const order={
      id:'ORD-'+Math.random().toString(36).slice(2,8).toUpperCase(),
      createdAt:Date.now(),
      total,
      items:cart.items,
      address:{line1,city,pin},
      slot,
      discount,
      coupon:coupon.trim().toUpperCase()||null,
      eta:tomorrow()
    }
    addOrder(order as any)
    cart.clear()
    setOpen(true)
  }

  const cls="w-full rounded-xl border px-3 py-2 bg-white text-slate-900 placeholder:opacity-60 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:opacity-60 dark:border-white/10"

  const applyCoupon = ()=>{
    const code = coupon.trim().toUpperCase()
    setCoupon(code)
    const c = (coupons as any).find((x:any)=>x.code===code)
    const sub = cart.items.reduce((a,b)=>a+b.price*b.qty,0)
    if(c && sub >= c.min){
      const amt = c.type==='flat' ? c.value : Math.round(sub*(c.value/100))
      setSavedAmt(amt)
      setSavedOpen(true)
      setTimeout(()=>setSavedOpen(false),3000)
      localStorage.setItem('appliedCoupon', code)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-6 md:px-12">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card p-4 space-y-3">
            <h2 className="font-semibold">1. Address</h2>
            <input className={cls} placeholder="House, street" value={line1} onChange={e=>setLine1(e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <input className={cls} placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
              <input className={cls} placeholder="PIN (6 digits)" value={pin} onChange={e=>setPin(e.target.value)} />
            </div>
            {!valid && <div className="text-sm text-red-500">Enter address, city and a valid 6-digit PIN.</div>}
          </div>

          <div className="card p-4 space-y-3">
            <h2 className="font-semibold">2. Delivery Slot</h2>
            <select className={cls} value={slot} onChange={e=>setSlot(e.target.value)}>
              <option>Today 6–9 PM</option>
              <option>Tomorrow 7–9 AM</option>
            </select>
          </div>

          <div className="card p-4 space-y-3">
            <h2 className="font-semibold">3. Coupons</h2>
            <div className="flex gap-2">
              <input className={cls} placeholder="Enter coupon (e.g. FRESH10)" value={coupon} onChange={e=>setCoupon(e.target.value)} />
              <button className="btn-soft" onClick={applyCoupon}>Apply</button>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {coupons.map((c:any) => (
                <button
                  key={c.code}
                  className={"card p-3 text-left hover:shadow-lg "+(applied?.code===c.code? "ring-2 ring-leaf": "")}
                  onClick={()=>{ setCoupon(c.code) }}
                >
                  <div className="font-semibold">{c.code}</div>
                  <div className="text-sm opacity-70">{c.label}</div>
                  <div className="text-xs opacity-60">Min ₹{c.min}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card p-4 h-max">
          <div className="space-y-2">
            <div className="flex justify-between"><span>Subtotal</span><PriceTag value={subtotal} /></div>
            <div className="flex justify-between"><span>Discount</span><PriceTag value={discount} /></div>
            <div className="flex justify-between font-semibold text-lg"><span>Total</span><PriceTag value={total} /></div>
            <button className={"btn-primary w-full "+(!valid? "opacity-60 pointer-events-none":"")} onClick={onPlace}>Place Order</button>
          </div>
        </div>
      </div>

      {/* Saved-money popup */}
      <AnimatePresence>
        {savedOpen && (
          <motion.div
            initial={{opacity:0, scale:0.95}}
            animate={{opacity:1, scale:1}}
            exit={{opacity:0, scale:0.95}}
            transition={{type:'spring', stiffness:240, damping:20}}
            className="fixed inset-0 z-[120] flex items-center justify-center p-6"
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur" />
            <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}}
              className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-elev">
              <div className="relative aspect-video bg-gradient-to-tr from-yellow-200/20 via-yellow-400/20 to-yellow-600/10">
                <MoneyBurst />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm opacity-80">Coupon Applied</div>
                    <div className="text-3xl font-semibold mt-1">You saved ₹{savedAmt}</div>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-neutral-900 p-4 text-center text-sm opacity-80">
                Discount applied to your total.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order placed modal */}
      <Modal open={open} onClose={()=>setOpen(false)}>
        <div className="space-y-4">
          <FuturePulse />
          <h3 className="text-xl font-semibold">Order placed!</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Estimated delivery: <strong>{tomorrow()}</strong> • Slot: {slot}
          </p>
          <div className="flex gap-2 justify-center">
            <Link to="/shop" className="btn-primary" onClick={()=>setOpen(false)}>Continue Shopping</Link>
          </div>
        </div>
      </Modal>
    </div>
  )
}
