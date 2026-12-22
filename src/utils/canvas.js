import { useEffect } from "react";

export function prefersReducedMotion() {
  return (
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function resizeCanvasToDisplay(canvas, maxDpr = 2) {
  const dpr = Math.min(devicePixelRatio || 1, maxDpr);
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  return dpr;
}

export function useCanvasLoop(containerRef, createRenderer) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const draw = createRenderer(el);
    if (!draw) return;

    let rafId = 0;
    let visible = false;
    const reduced = prefersReducedMotion();

    const frame = (ts) => {
      draw(ts / 1000);
      rafId =
        visible && !document.hidden && !reduced
          ? requestAnimationFrame(frame)
          : 0;
    };

    const start = () => {
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        start();
      },
      { rootMargin: "80px" },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", start);

    const ro = new ResizeObserver(start);
    ro.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      visible = false;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);
}
