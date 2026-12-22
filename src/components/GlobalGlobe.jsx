import { useRef } from "react";
import { GLOBE_MARKETS, WORLD_DOTS } from "../data/worldDots.js";
import { resizeCanvasToDisplay, useCanvasLoop } from "../utils/canvas.js";

const DEG_TO_RAD = Math.PI / 180;

const toSpherePoint = (lon, lat) => [
  Math.cos(lat * DEG_TO_RAD) * Math.sin(lon * DEG_TO_RAD),
  Math.sin(lat * DEG_TO_RAD),
  Math.cos(lat * DEG_TO_RAD) * Math.cos(lon * DEG_TO_RAD),
];

export function GlobalGlobe() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const dragRef = useRef({ on: false, x: 0, off: 0, v: 0 });

  useCanvasLoop(wrapRef, () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dotPoints = [];
    for (let i = 0; i < WORLD_DOTS.length; i += 2) {
      dotPoints.push(toSpherePoint(WORLD_DOTS[i], WORLD_DOTS[i + 1]));
    }
    const cityPoints = GLOBE_MARKETS.map(([name, lon, lat]) => ({
      n: name,
      p: toSpherePoint(lon, lat),
    }));

    const tilt = 0.14;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    return (t) => {
      const dpr = resizeCanvasToDisplay(canvas);
      const w = canvas.width;
      const h = canvas.height;
      const r = Math.min(w, h) * 0.42;
      const drag = dragRef.current;

      if (!drag.on) {
        drag.off += drag.v;
        drag.v *= 0.95;
      }

      const rotY = -68 * DEG_TO_RAD + Math.sin(t * 0.12) * 0.5 + drag.off;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const project = (pt) => {
        const x1 = pt[0] * cosY + pt[2] * sinY;
        const z1 = -pt[0] * sinY + pt[2] * cosY;
        const y2 = pt[1] * cosTilt - z1 * sinTilt;
        const z2 = pt[1] * sinTilt + z1 * cosTilt;
        return [w / 2 + x1 * r, h / 2 - y2 * r, z2];
      };

      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(
        w / 2 - r * 0.35,
        h / 2 - r * 0.4,
        r * 0.1,
        w / 2,
        h / 2,
        r,
      );
      grad.addColorStop(0, "#0f3bb5");
      grad.addColorStop(0.65, "#041a5c");
      grad.addColorStop(1, "#020b30");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, 7);
      ctx.fill();

      ctx.strokeStyle = "#4f9dff88";
      ctx.lineWidth = 1.5 * dpr;
      ctx.stroke();

      for (const pt of dotPoints) {
        const [sx, sy, sz] = project(pt);
        if (sz < 0.02) continue;
        ctx.globalAlpha = 0.35 + 0.65 * sz;
        ctx.fillStyle = "#a9d0ff";
        const size = (1.5 + sz * 1.7) * dpr * (r / dpr > 180 ? 1.15 : 0.9);
        ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
      }

      ctx.globalAlpha = 1;
      const origin = project(cityPoints[0].p);
      for (const [idx, city] of cityPoints.entries()) {
        const [cx, cy, cz] = project(city.p);
        if (idx && cz > 0.05 && origin[2] > 0.05) {
          const midX = (cx + origin[0]) / 2;
          const midY = (cy + origin[1]) / 2;
          const dx = midX - w / 2;
          const dy = midY - h / 2;
          const arcScale = 1.28;
          ctx.strokeStyle = "#00dcc0";
          ctx.globalAlpha = 0.55 * Math.min(1, cz * 3);
          ctx.lineWidth = 1.6 * dpr;
          ctx.setLineDash([5 * dpr, 6 * dpr]);
          ctx.lineDashOffset = -t * 18 * dpr;
          ctx.beginPath();
          ctx.moveTo(origin[0], origin[1]);
          ctx.quadraticCurveTo(
            w / 2 + dx * arcScale,
            h / 2 + dy * arcScale,
            cx,
            cy,
          );
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      ctx.font = `700 ${13 * dpr}px Manrope, sans-serif`;
      for (const [idx, city] of cityPoints.entries()) {
        const [cx, cy, cz] = project(city.p);
        if (cz < 0.12) continue;
        ctx.globalAlpha = Math.min(1, (cz - 0.12) * 5);
        const pulse = (t * 0.7 + idx * 0.2) % 1;
        ctx.strokeStyle = idx ? "#00dcc0" : "#ffd27a";
        ctx.lineWidth = 1.5 * dpr;
        ctx.globalAlpha *= 1 - pulse;
        ctx.beginPath();
        ctx.arc(cx, cy, (4 + pulse * 14) * dpr, 0, 7);
        ctx.stroke();

        ctx.globalAlpha = Math.min(1, (cz - 0.12) * 5);
        ctx.fillStyle = idx ? "#00dcc0" : "#ffd27a";
        ctx.beginPath();
        ctx.arc(cx, cy, (idx ? 4 : 6) * dpr, 0, 7);
        ctx.fill();

        const alignLeft =
          city.n !== "Bangladesh" && city.n !== "UAE" && city.n !== "India";
        ctx.textAlign = alignLeft ? "left" : "right";
        const labelX = cx + (alignLeft ? 10 : -11) * dpr;
        const labelY = cy + (city.n === "Bangladesh" ? -8 : 4) * dpr;
        ctx.strokeStyle = "#020b30";
        ctx.lineWidth = 4 * dpr;
        ctx.strokeText(city.n, labelX, labelY);
        ctx.fillStyle = "#fff";
        ctx.fillText(city.n, labelX, labelY);
      }

      ctx.globalAlpha = 1;
    };
  });

  return (
    <div
      className="globe"
      ref={wrapRef}
      onPointerDown={(e) => {
        dragRef.current.on = true;
        dragRef.current.x = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const drag = dragRef.current;
        if (drag.on) {
          drag.v = (e.clientX - drag.x) * -0.005;
          drag.off += drag.v;
          drag.x = e.clientX;
        }
      }}
      onPointerUp={() => {
        dragRef.current.on = false;
      }}
      onPointerCancel={() => {
        dragRef.current.on = false;
      }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Rotating globe showing India as the starting market and eight markets under consideration: UAE, Kenya, Nigeria, Indonesia, Philippines, Bangladesh, Vietnam and South Africa."
      />
    </div>
  );
}
