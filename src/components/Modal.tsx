
import { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
export default function Modal({open, onClose, children}:{open:boolean; onClose:()=>void; children:ReactNode}){
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur" onClick={onClose} />
          <motion.div initial={{y:40, scale:0.96, opacity:0}} animate={{y:0, scale:1, opacity:1}} exit={{y:20, scale:0.98, opacity:0}}
            transition={{type:'spring', stiffness:220, damping:20}}
            className="relative rounded-2xl bg-white dark:bg-neutral-900 p-6 w-full max-w-md text-center shadow-xl">
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
