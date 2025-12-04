
import { motion } from 'framer-motion'
export default function FuturePulse(){
  return (
    <div className="relative overflow-hidden rounded-2xl shadow-elev">
      <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-leaf/30 via-lime/30 to-sky/30 animate-pulse"></div>
      <svg viewBox="0 0 600 160" className="relative w-full h-32">
        <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#21ba72"/><stop offset="50%" stopColor="#a3e635"/><stop offset="100%" stopColor="#38bdf8"/>
        </linearGradient></defs>
        <motion.polyline
          points="0,100 60,90 120,110 180,70 240,85 300,60 360,100 420,75 480,95 540,80 600,90"
          fill="none" stroke="url(#g)" strokeWidth="4" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  )
}
