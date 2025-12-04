
import { useEffect } from 'react'
export default function BacklightBoot(){
  useEffect(()=>{
    const set = (el, e)=>{
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    const onMove = (e)=>{
      const targets = document.querySelectorAll('.card')
      targets.forEach(el => set(el, e))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return ()=> window.removeEventListener('pointermove', onMove)
  },[])
  return null
}
