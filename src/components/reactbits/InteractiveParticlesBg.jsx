import { useEffect, useRef } from 'react';

/**
 * Interactive Glowing CoreFit Grid Background:
 * Replaces particles with a reactive cyber-athletic grid whose lines,
 * intersection nodes, and cells illuminate in glowing #F97316 orange & white
 * around the cursor and shift subtly with scroll.
 */
export default function InteractiveParticlesBg() {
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

    const mouse = { x: -9999, y: -9999, targetX: -9999, targetY: -9999 };
    const handleMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    const handleTouch = (e) => {
      if (e.touches[0]) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
      }
    };
    const handleLeave = () => {
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleTouch, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    const particles = Array.from({ length: window.innerWidth < 768 ? 18 : 34 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.25 - Math.random() * 0.45,
      r: Math.random() * 1.6 + 0.9,
      orange: i % 3 !== 2,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const isMobile = w < 768;
      const cellSize = isMobile ? 38 : 48;
      const glowRadius = isMobile ? 140 : 210;

      // Smooth pointer interpolation
      if (mouse.targetX === -9999) {
        mouse.x = -9999;
        mouse.y = -9999;
      } else if (mouse.x === -9999) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      } else {
        mouse.x += (mouse.targetX - mouse.x) * 0.18;
        mouse.y += (mouse.targetY - mouse.y) * 0.18;
      }

      ctx.clearRect(0, 0, w, h);

      // Subtle scroll offset so grid glides with scroll
      const scrollOffset = (window.scrollY * 0.25) % cellSize;

      // Base subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= w; x += cellSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = -scrollOffset; y <= h; y += cellSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Subtle atmospheric floating background particles (no cluttering lines)
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        else if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        else if (p.y > h) p.y = 0;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.shadowBlur = p.orange ? 10 : 6;
        ctx.shadowColor = p.orange ? '#f97316' : '#ffffff';
        ctx.fillStyle = p.orange ? 'rgba(249, 115, 22, 0.36)' : 'rgba(255, 255, 255, 0.22)';
        ctx.fill();
        ctx.restore();
      }

      // Interactive pointer-illuminated grid cells & glowing intersections
      if (mouse.x > -500 && mouse.y > -500) {
        // Soft radial orange aura around cursor
        const radial = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          glowRadius
        );
        radial.addColorStop(0, 'rgba(249, 115, 22, 0.22)');
        radial.addColorStop(0.5, 'rgba(234, 88, 12, 0.08)');
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = radial;
        ctx.fillRect(
          mouse.x - glowRadius,
          mouse.y - glowRadius,
          glowRadius * 2,
          glowRadius * 2
        );

        const startX = Math.max(0, Math.floor((mouse.x - glowRadius) / cellSize) * cellSize);
        const endX = Math.min(w, Math.ceil((mouse.x + glowRadius) / cellSize) * cellSize);
        const startY =
          Math.floor((mouse.y - glowRadius + scrollOffset) / cellSize) * cellSize - scrollOffset;
        const endY = mouse.y + glowRadius + cellSize;

        for (let gx = startX; gx <= endX; gx += cellSize) {
          for (let gy = startY; gy <= endY; gy += cellSize) {
            const cx = gx + cellSize / 2;
            const cy = gy + cellSize / 2;
            const dist = Math.hypot(cx - mouse.x, cy - mouse.y);

            if (dist < glowRadius) {
              const intensity = 1 - dist / glowRadius;

              // Glowing cell fill (kept subtle so foreground content always pops)
              ctx.fillStyle = `rgba(249, 115, 22, ${intensity * 0.10})`;
              ctx.fillRect(gx + 1, gy + 1, cellSize - 2, cellSize - 2);

              // Glowing cell border
              ctx.save();
              ctx.strokeStyle = `rgba(249, 115, 22, ${0.18 + intensity * 0.5})`;
              ctx.shadowBlur = 12 * intensity;
              ctx.shadowColor = '#f97316';
              ctx.lineWidth = 1;
              ctx.strokeRect(gx, gy, cellSize, cellSize);
              ctx.restore();

              // Bright white-orange intersection node
              if (intensity > 0.35) {
                ctx.save();
                ctx.beginPath();
                ctx.arc(gx, gy, 1.8 + intensity * 1.5, 0, Math.PI * 2);
                ctx.fillStyle = intensity > 0.7 ? '#ffffff' : '#f97316';
                ctx.shadowBlur = 12;
                ctx.shadowColor = '#f97316';
                ctx.fill();
                ctx.restore();
              }
            }
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleTouch);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
