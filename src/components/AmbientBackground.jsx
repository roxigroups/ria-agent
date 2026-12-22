import { useEffect, useRef } from "react";
import { prefersReducedMotion, resizeCanvasToDisplay } from "../utils/canvas.js";

export function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const count = innerWidth < 700 ? 14 : 34;
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: (idx * 0.618034) % 1,
      y: (idx * 0.754877) % 1,
      z: 0.25 + ((idx * 0.3247) % 1) * 0.75,
      phase: idx,
    }));

    const draw = (t) => {
      const dpr = resizeCanvasToDisplay(canvas, 1.5);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;

      for (const p of particles) {
        const x = (((p.x + t * 0.0035 * p.z + currentX * 0.02 * p.z) % 1) + 1) % 1;
        const y =
          (((p.y -
            scrollY * 12e-5 * p.z -
            t * 0.003 * p.z +
            currentY * 0.02 * p.z) %
            1) +
            1) %
          1;
        ctx.globalAlpha =
          (0.18 + 0.4 * p.z) * (0.7 + 0.3 * Math.sin(t * 0.9 + p.phase));
        ctx.fillStyle = p.phase % 5 ? "#a9c4ff" : "#00dcc0";
        ctx.beginPath();
        ctx.arc(x * w, y * h, p.z * p.z * 2.6 * dpr + 0.4, 0, 7);
        ctx.fill();
      }

      if (!reduced && !document.hidden) {
        rafId = requestAnimationFrame((ts) => draw(ts / 1000));
      } else {
        rafId = 0;
      }
    };

    draw(0);

    const refresh = () => {
      if (!rafId) draw(performance.now() / 1000);
    };

    const onPointerMove = (e) => {
      targetX = e.clientX / innerWidth - 0.5;
      targetY = e.clientY / innerHeight - 0.5;
      const glow = e.target?.closest?.(".glow");
      if (glow) {
        const rect = glow.getBoundingClientRect();
        glow.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        glow.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    };

    addEventListener("pointermove", onPointerMove, { passive: true });
    addEventListener("resize", refresh);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      cancelAnimationFrame(rafId);
      rafId = -1;
      removeEventListener("pointermove", onPointerMove);
      removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient" aria-hidden="true" />;
}
