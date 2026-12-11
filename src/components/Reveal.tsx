import type { ReactNode } from 'react'
import { motion } from 'motion/react'

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 50px 0px' }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  )
}
