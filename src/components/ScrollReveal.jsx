import { motion } from 'framer-motion';

/**
 * Reusable ScrollReveal: animates content IN when entering the viewport
 * and OUT when leaving. Tuned with low `amount: 0.04` so tall sections on
 * small mobile devices always reveal reliably.
 */
export default function ScrollReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.04 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative z-10 will-change-[transform,opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
}
