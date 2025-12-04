
import { Outlet, NavLink, Link } from 'react-router-dom'
import Logo from '@/components/Logo'
import { useCart } from '@/store/cart'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BacklightBoot from '@/components/BacklightBoot'

export default function AppShell(){
  const cartCount = useCart(s=>s.items.reduce((a,b)=>a+b.qty,0))
  const [theme, setTheme] = useState<'light'|'dark'>(() => (localStorage.getItem('theme') as any) || 'dark')
  const [toast, setToast] = useState<string|null>(null)
  useEffect(()=>{ const root=document.documentElement; if(theme==='dark') root.classList.add('dark'); else root.classList.remove('dark'); localStorage.setItem('theme',theme) },[theme])
  useEffect(()=>{ const onAdd=(e:any)=>{ setToast(`Added: ${e.detail?.name || 'Item'}`); setTimeout(()=> setToast(null), 1600) }; window.addEventListener('added-to-cart', onAdd as any); return ()=> window.removeEventListener('added-to-cart', onAdd as any) },[])
  const link=(to:string,label:string)=>(<NavLink to={to} className={({isActive})=>'px-3 py-2 rounded-xl ' + (isActive? 'bg-leaf text-white':'hover:bg-black/5 dark:hover:bg-white/10')}>{label}</NavLink>)
  return (
    <div className="min-h-screen bg-cream text-slate-800 dark:bg-darkbg dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b bg-white/70 dark:bg-darkbg/70 backdrop-blur">
        <div className="w-full flex items-center justify-between p-3 px-4 md:px-6">
          <Link to="/" className="flex items-center gap-3"><Logo /></Link>
          <nav className="flex items-center gap-2">
            {link('/','Home')}{link('/shop','Shop')}{link('/recipes','Recipes')}{link('/about','About')}{link('/history','History')}{link('/admin/products','Admin')}{link('/faq','FAQ')}{link('/contact','Contact')}
            <NavLink to="/cart" className={({isActive})=>'ml-2 px-3 py-2 rounded-xl ' + (isActive? 'bg-leaf text-white':'hover:bg-black/5 dark:hover:bg-white/10')}>
              Cart <span className="ml-1 px-2 py-0.5 text-xs rounded-pill bg-leaf text-white">{cartCount}</span>
            </NavLink>
            <button className="ml-4 btn-soft" onClick={()=> setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'Light':'Dark'}</button>
          </nav>
        </div>
      </header>
      <main className="w-full"><Outlet /></main>
      <footer className="border-t py-10 text-sm opacity-70 text-center">© 2025 DailyGrocer</footer>
      <BacklightBoot />
      <AnimatePresence>{toast && (<motion.div initial={{y:-20,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-20,opacity:0}} transition={{type:'spring',stiffness:240,damping:20}} className="fixed right-4 top-4 z-[60] rounded-xl bg-leaf text-white px-4 py-2 shadow-elev">{toast}</motion.div>)}</AnimatePresence>
    </div>
  )
}
