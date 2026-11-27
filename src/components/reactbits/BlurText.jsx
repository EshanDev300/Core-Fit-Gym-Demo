import { motion } from 'framer-motion';

/**
 * ReactBits BlurText: staggered blur-to-crisp text reveal.
 */
export default function BlurText({
  text = '',
  delay = 65,
  className = '',
  animateBy = 'words',
  direction = 'top',
}) {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const yOffset = direction === 'top' ? -18 : 18;

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ filter: 'blur(10px)', opacity: 0, y: yOffset }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.55,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-[transform,filter,opacity]"
        >
          {segment === ' ' ? '\u00A0' : segment}
        </motion.span>
      ))}
    </span>
  );
}
