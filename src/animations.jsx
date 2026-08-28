import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Reusable hook + wrapper that triggers animations when element enters viewport.
 * `amount` controls what fraction of element must be visible.
 */
export function useScrollReveal(amount = 0.2) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount })
  return { ref, isInView }
}

/* ── Core fade-up variant ──────────────────────────────────────── */
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

/* ── Stagger container ─────────────────────────────────────────── */
export const staggerContainer = (stagger = 0.12, delayChildren = 0.1) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
})

/* ── Slide in from left ────────────────────────────────────────── */
export const slideLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ── Scale in ──────────────────────────────────────────────────── */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.93 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * ScrollReveal — wraps children in a motion.div that fades in on scroll.
 * Usage: <ScrollReveal variant={fadeUp} delay={0.2}>{children}</ScrollReveal>
 */
export function ScrollReveal({
  children,
  variant = fadeUp,
  delay = 0,
  amount = 0.2,
  className = '',
}) {
  const { ref, isInView } = useScrollReveal(amount)
  return (
    <motion.div
      ref={ref}
      variants={variant}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
