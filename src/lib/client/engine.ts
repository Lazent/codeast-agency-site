/**
 * Tło "sieć neuronowa" (canvas). Wydzielone z controller.ts.
 * - szanuje prefers-reduced-motion (rysuje jedną statyczną klatkę),
 * - zatrzymuje animację, gdy karta jest ukryta (oszczędza CPU/baterię),
 * - skaluje liczbę cząstek do szerokości ekranu.
 */
export function startEngine(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LINK_DIST = 150;
  const LINK_DIST_SQ = LINK_DIST * LINK_DIST;

  let w = 0;
  let h = 0;
  let particles: { x: number; y: number; vx: number; vy: number }[] = [];

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = w < 768 ? 24 : 40;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = (step: boolean) => {
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 1;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (step) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d = dx * dx + dy * dy;
        if (d < LINK_DIST_SQ) {
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - Math.sqrt(d) / LINK_DIST) * 0.4})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(139, 92, 246, 0.6)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let raf = 0;
  const loop = () => {
    draw(true);
    raf = requestAnimationFrame(loop);
  };

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduced) loop();
  };

  if (reduced) draw(false);
  else loop();
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibility);
    cancelAnimationFrame(raf);
  };
}