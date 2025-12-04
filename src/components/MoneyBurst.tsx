
import { motion } from "framer-motion";

export default function MoneyBurst() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {[...Array(16)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5, y: 40, x: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.4, 0.8],
            y: [-20, -60, -100],
            x: (Math.random() - 0.5) * 120,
          }}
          transition={{
            duration: 1.4,
            delay: i * 0.05,
            repeat: Infinity,
          }}
          className="absolute left-1/2 top-1/2 text-yellow-300 text-2xl"
        >
          ₹
        </motion.div>
      ))}
    </div>
  );
}
