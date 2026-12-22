import { useEffect, useRef } from "react";
import { assetUrl } from "../utils/assets.js";
import { prefersReducedMotion } from "../utils/canvas.js";

export function RiaRobot({
  className = "",
  eager = false,
  alt = "RIA, a white and blue robot wearing the RIA logo",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let visible = true;
    let blinkTimer = 0;

    const animate = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      el.style.setProperty("--ex", curX.toFixed(3));
      el.style.setProperty("--ey", curY.toFixed(3));
      rafId =
        Math.abs(targetX - curX) + Math.abs(targetY - curY) > 0.01
          ? requestAnimationFrame(animate)
          : 0;
    };

    const onPointerMove = (e) => {
      if (!visible) return;
      const rect = el.getBoundingClientRect();
      targetX = Math.max(
        -1,
        Math.min(
          1,
          (e.clientX - rect.left - rect.width * 0.505) / (innerWidth * 0.5),
        ),
      );
      targetY = Math.max(
        -1,
        Math.min(
          1,
          (e.clientY - rect.top - rect.height * 0.18) / (innerHeight * 0.5),
        ),
      );
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(el);

    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(
        () => {
          if (visible) {
            el.classList.add("blink");
            setTimeout(() => el.classList.remove("blink"), 150);
          }
          scheduleBlink();
        },
        2600 + Math.random() * 3600,
      );
    };
    scheduleBlink();

    addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(blinkTimer);
      io.disconnect();
      removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div ref={ref} className={`robot ${className}`}>
      <img
        src={assetUrl("/images/ria-robot.webp")}
        width={1254}
        height={1254}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
      <i className="eye l" aria-hidden="true">
        <b />
      </i>
      <i className="eye r" aria-hidden="true">
        <b />
      </i>
    </div>
  );
}
