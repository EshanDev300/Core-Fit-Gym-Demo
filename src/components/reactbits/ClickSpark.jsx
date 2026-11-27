import { useEffect, useRef } from 'react';

/**
 * ReactBits ClickSpark: fires a crisp orange & white energy spark burst
 * and expanding shockwave ring wherever the user clicks or taps.
 */
export default function ClickSpark() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const bursts = [];

    const handlePointerDown = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const sparkCount = 10;

      const sparks = Array.from({ length: sparkCount }, (_, i) => {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
        const speed = 2.6 + Math.random() * 2.8;
        return {
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          len: 8 + Math.random() * 7,
          orange: i % 3 !== 0,
        };
      });

      bursts.push({
        x,
        y,
        radius: 4,
        alpha: 1,
        sparks,
      });
    };

    window.addEventListener('pointerdown', handlePointerDown);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let b = bursts.length - 1; b >= 0; b--) {
        const burst = bursts[b];
        burst.alpha -= 0.045;
        burst.radius += 2.6;

        if (burst.alpha <= 0) {
          bursts.splice(b, 1);
          continue;
        }

        // Expanding shockwave ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, burst.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(249, 115, 22, ${burst.alpha * 0.55})`;
        ctx.lineWidth = 1.6;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#f97316';
        ctx.stroke();
        ctx.restore();

        // Radial energy sparks
        for (const s of burst.sparks) {
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.94;
          s.vy *= 0.94;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 2.4, s.y - s.vy * 2.4);
          ctx.strokeStyle = s.orange
            ? `rgba(249, 115, 22, ${burst.alpha})`
            : `rgba(255, 255, 255, ${burst.alpha})`;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#f97316';
          ctx.stroke();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9997]"
    />
  );
}
