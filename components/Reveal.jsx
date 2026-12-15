import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

// Content rises into place on first view.
// The same element is rendered on the server and in the browser on purpose: the server sends it at opacity 0.001,
// so the browser has to be the one to bring it up. For visitors with "Reduce Motion" switched on it shows at once,
// with no movement. (The earlier version swapped in a plain <div> for those visitors, which left the server's
// hidden style in place and the content invisible.)
// A timeout guarantees nothing stays hidden if the observer never fires (print, odd scroll containers).
export default function Reveal({ children, delay = 0, y = 24, className = '' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const [forced, setForced] = useState(false)
  useEffect(() => { const t = setTimeout(() => setForced(true), 2500); return () => clearTimeout(t) }, [])
  const show = reduce || inView || forced
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0.001, y }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0.001, y }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: inView ? delay : 0 }}>
      {children}
    </motion.div>
  )
}
