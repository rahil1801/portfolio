'use client'

import { motion, useScroll } from 'framer-motion'

/** The guiding light as a thread along the top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress, backgroundImage: 'var(--flame)' }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
    />
  )
}
