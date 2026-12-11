import type { PointerEvent, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export function Reveal({
  children,
  className = '',
  holographic = false,
}: {
  children: ReactNode
  className?: string
  holographic?: boolean
}) {
  const reduced = useReducedMotion()
  function spot(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || reduced) return
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    element.style.setProperty('--spot-x', `${x * 100}%`)
    element.style.setProperty('--spot-y', `${y * 100}%`)
    element.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`)
    element.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`)
  }
  return (
    <motion.div
      className={`${className}${holographic ? ' holographic' : ''}`}
      onPointerMove={holographic ? spot : undefined}
      onPointerLeave={
        holographic
          ? (event) => {
              event.currentTarget.style.removeProperty('--tilt-x')
              event.currentTarget.style.removeProperty('--tilt-y')
            }
          : undefined
      }
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 50px 0px' }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  )
}
