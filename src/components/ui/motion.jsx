import { motion } from 'framer-motion'

// Reduced motion is handled once, globally, by <MotionConfig reducedMotion="user">.
const EASE_OUT = [0.16, 1, 0.3, 1]
const VIEWPORT = { once: true, margin: '-80px' }

/** Scroll reveal: plays once per element, never again on scroll-back. */
export function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}

const ITEM = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
}

/** Parent for staggered groups. Children must use <StaggerItem>. */
export function Stagger({ children, className, step = 0.07, as = 'div' }) {
  const Component = motion[as]

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: step } } }}
    >
      {children}
    </Component>
  )
}

export function StaggerItem({ children, className, as = 'div' }) {
  const Component = motion[as]

  return (
    <Component className={className} variants={ITEM}>
      {children}
    </Component>
  )
}
