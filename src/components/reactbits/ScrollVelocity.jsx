import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion';

function VelocityTrack({ children, baseVelocity = 60, className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get());

    const next = baseX.get() + moveBy;
    baseX.set(next <= -50 ? 0 : next >= 0 ? -50 : next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="overflow-hidden whitespace-nowrap select-none">
      <motion.div className={`inline-flex items-center gap-8 ${className}`} style={{ x }}>
        <span>{children}</span>
        <span>{children}</span>
        <span>{children}</span>
        <span>{children}</span>
      </motion.div>
    </div>
  );
}

/**
 * ReactBits ScrollVelocity: dual kinetic marquee responding to scroll speed.
 */
export default function ScrollVelocity({
  texts = ['CORE FIT', 'GENTS & LADIES', 'STRENGTH & CONDITIONING'],
  velocity = 3.2,
}) {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#08090c] py-5">
      <div className="space-y-2">
        <VelocityTrack
          baseVelocity={-velocity}
          className="font-display text-4xl tracking-wider text-white/90 sm:text-5xl"
        >
          {texts.map((t, i) => (
            <span key={i} className="inline-flex items-center gap-6 pr-6">
              <span>{t}</span>
              <span className="h-2.5 w-2.5 rotate-45 bg-[#f97316]" />
            </span>
          ))}
        </VelocityTrack>
        <VelocityTrack
          baseVelocity={velocity * 0.85}
          className="font-display text-3xl tracking-widest text-[#f97316]/85 sm:text-4xl"
        >
          {['IRON • SWEAT • DISCIPLINE', 'MALIR KARACHI', 'DEDICATED GENTS & LADIES WINGS'].map(
            (t, i) => (
              <span key={i} className="inline-flex items-center gap-6 pr-6">
                <span>{t}</span>
                <span className="h-2 w-2 rounded-full bg-white/70" />
              </span>
            )
          )}
        </VelocityTrack>
      </div>
    </section>
  );
}
