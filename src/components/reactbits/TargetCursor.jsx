import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * ReactBits HUD TargetCursor restored with 4-corner brackets + intense neon
 * CoreFit orange glow. Automatically hides on touch devices.
 */
export default function TargetCursor({
  targetSelector = '.cursor-target, a, button',
  spinDuration = 4,
  hideDefaultCursor = true,
}) {
  const cursorRef = useRef(null);
  const cornersRef = useRef([]);
  const dotRef = useRef(null);
  const trailCanvasRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const check = () => setIsDesktop(mediaQuery.matches && window.innerWidth >= 768);
    check();
    mediaQuery.addEventListener('change', check);
    window.addEventListener('resize', check);
    return () => {
      mediaQuery.removeEventListener('change', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const originalCursor = document.body.style.cursor;
    if (hideDefaultCursor) {
      document.body.style.cursor = 'none';
    }

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      opacity: 0,
    });

    const spinTl = gsap.to(cursor, {
      rotation: 360,
      duration: spinDuration,
      repeat: -1,
      ease: 'none',
    });

    let activeTarget = null;

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        opacity: 1,
        duration: 0.12,
        ease: 'power3.out',
      });

      const el = e.target.closest(targetSelector);
      if (el && el !== activeTarget) {
        activeTarget = el;
        spinTl.pause();
        gsap.to(cursor, { rotation: 0, duration: 0.2, ease: 'power2.out' });
        gsap.to(cornersRef.current, {
          scale: 1.28,
          borderColor: '#ffffff',
          duration: 0.2,
          ease: 'power2.out',
        });
        gsap.to(dotRef.current, {
          scale: 1.5,
          backgroundColor: '#f97316',
          duration: 0.2,
        });
      } else if (!el && activeTarget) {
        activeTarget = null;
        spinTl.resume();
        gsap.to(cornersRef.current, {
          scale: 1,
          borderColor: '#f97316',
          duration: 0.22,
          ease: 'power2.out',
        });
        gsap.to(dotRef.current, {
          scale: 1,
          backgroundColor: '#ffffff',
          duration: 0.2,
        });
      }
    };

    const handleDown = () => {
      gsap.to(cursor, { scale: 0.78, duration: 0.1, ease: 'power2.out' });
      gsap.to(dotRef.current, { scale: 2.1, duration: 0.1 });
    };

    const handleUp = () => {
      gsap.to(cursor, { scale: 1, duration: 0.18, ease: 'back.out(2)' });
      gsap.to(dotRef.current, { scale: activeTarget ? 1.5 : 1, duration: 0.18 });
    };

    const handleLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      spinTl.kill();
      document.body.style.cursor = originalCursor;
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isDesktop, targetSelector, spinDuration, hideDefaultCursor]);

  useEffect(() => {
    if (!isDesktop || !trailCanvasRef.current) return;
    const canvas = trailCanvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const points = [];
    const handleMoveTrail = (e) => {
      points.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (points.length > 24) points.shift();
    };
    window.addEventListener('mousemove', handleMoveTrail);

    const renderTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.055;
        if (points[i].life <= 0) points.splice(i, 1);
      }

      if (points.length > 1) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const alpha = Math.max(0, p1.life * 0.7);

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(249, 115, 22, ${alpha})`;
          ctx.lineWidth = Math.max(1, p1.life * 4.5);
          ctx.lineCap = 'round';
          ctx.shadowBlur = 14;
          ctx.shadowColor = '#f97316';
          ctx.stroke();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(renderTrail);
    };
    animId = requestAnimationFrame(renderTrail);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMoveTrail);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <>
      <canvas
        ref={trailCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998]"
      />
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 will-change-transform"
        style={{ filter: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.9))' }}
      >
        {/* Glowing radial aura */}
        <div className="absolute inset-0 rounded-full bg-[#f97316]/20 blur-md" />
        {/* Center energy dot */}
        <div
          ref={dotRef}
          className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_#f97316,0_0_6px_#ffffff]"
        />
        {/* Four glowing HUD corner brackets */}
        {[
          'left-0 top-0 border-l-2 border-t-2 rounded-tl-[3px]',
          'right-0 top-0 border-r-2 border-t-2 rounded-tr-[3px]',
          'left-0 bottom-0 border-l-2 border-b-2 rounded-bl-[3px]',
          'right-0 bottom-0 border-r-2 border-b-2 rounded-br-[3px]',
        ].map((posClass, idx) => (
          <span
            key={idx}
            ref={(el) => (cornersRef.current[idx] = el)}
            className={`absolute h-2.5 w-2.5 border-[#f97316] shadow-[0_0_10px_rgba(249,115,22,0.85)] ${posClass}`}
          />
        ))}
      </div>
    </>
  );
}
