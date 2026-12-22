import { useEffect, useRef } from "react";
import type { Element, Molecule } from "../lib/molecule";
import { cn } from "../utils/cn";

const LOOK: Record<Element, { r: number; light: string; mid: string; dark: string; ink: string }> = {
  C: { r: 0.44, light: "#b36943", mid: "#4a1c09", dark: "#1c0802", ink: "#fff4da" },
  O: { r: 0.42, light: "#ffa382", mid: "#d8210a", dark: "#7a0c00", ink: "#ffffff" },
  H: { r: 0.29, light: "#ffffff", mid: "#fff1d2", dark: "#d99a4a", ink: "#431807" },
};

interface Props {
  molecule: Molecule;
  label: string;
  className?: string;
  fill?: number;
  tilt?: number;
  showLabels?: boolean;
  paused?: boolean;
}

export function Molecule3D({
  molecule,
  label,
  className,
  fill = 0.9,
  tilt = 0.35,
  showLabels = false,
  paused = false,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angle = useRef({ x: tilt, y: 0.6, vx: 0, vy: 0 });
  const opts = useRef({ showLabels, paused });
  opts.current = { showLabels, paused };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = angle.current;
    let raf = 0;
    let visible = false;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const reach = molecule.radius + 0.35;
      const unit = ((Math.min(w, h) / 2) * fill) / reach;
      const cam = reach * 4.2;
      const [sx, cx, sy, cy] = [Math.sin(a.x), Math.cos(a.x), Math.sin(a.y), Math.cos(a.y)];

      const pts = molecule.atoms.map(({ el, pos: [x, y, z] }) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const k = cam / (cam - z2);
        return { el, x: w / 2 + x1 * unit * k, y: h / 2 - y1 * unit * k, z: z2, k, X: x1, Y: y1 };
      });

      // мягкая объёмная тень под молекулой для глубины
      const shadowW = Math.min(w * 0.4, reach * unit * 0.85);
      const sg = ctx.createRadialGradient(w / 2, h * 0.86, 2, w / 2, h * 0.86, shadowW);
      sg.addColorStop(0, "rgba(67, 24, 7, 0.16)");
      sg.addColorStop(1, "rgba(67, 24, 7, 0)");
      ctx.save();
      ctx.translate(w / 2, h * 0.88);
      ctx.scale(1, 0.24);
      ctx.translate(-w / 2, -h * 0.86);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.86, shadowW, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      type Item = { z: number; paint: () => void };
      const items: Item[] = [];

      for (const [i, j] of molecule.bonds) {
        const from = pts[i];
        const to = pts[j];
        const len = Math.hypot(to.X - from.X, to.Y - from.Y, to.z - from.z);
        const at = (s: number) => {
          const z = from.z + (to.z - from.z) * s;
          const k = cam / (cam - z);
          return {
            x: w / 2 + (from.X + (to.X - from.X) * s) * unit * k,
            y: h / 2 - (from.Y + (to.Y - from.Y) * s) * unit * k,
            z,
            k,
          };
        };
        const p = at((LOOK[from.el].r * 0.92) / len);
        const q = at(1 - (LOOK[to.el].r * 0.92) / len);
        items.push({
          z: (p.z + q.z) / 2,
          paint: () => {
            const width = 0.2 * unit * ((p.k + q.k) / 2);
            const stroke = (color: string, lw: number, off: number) => {
              ctx.strokeStyle = color;
              ctx.lineWidth = lw;
              ctx.lineCap = "butt";
              ctx.beginPath();
              ctx.moveTo(p.x - off, p.y - off);
              ctx.lineTo(q.x - off, q.y - off);
              ctx.stroke();
            };
            stroke("#7a340f", width, 0);
            stroke("#e9a45c", width * 0.6, width * 0.08);
            stroke("#ffe3b0", width * 0.22, width * 0.18);
          },
        });
      }

      for (const p of pts) {
        items.push({
          z: p.z,
          paint: () => {
            const look = LOOK[p.el];
            const r = look.r * unit * p.k;
            const g = ctx.createRadialGradient(
              p.x - r * 0.36,
              p.y - r * 0.4,
              r * 0.05,
              p.x,
              p.y,
              r,
            );
            g.addColorStop(0, look.light);
            g.addColorStop(0.46, look.mid);
            g.addColorStop(1, look.dark);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(255, 244, 218, 0.25)";
            ctx.lineWidth = Math.max(1, r * 0.05);
            ctx.stroke();

            if (opts.current.showLabels && r >= 8.5) {
              ctx.fillStyle = look.ink;
              ctx.font = `700 ${Math.round(r * 0.85)}px "Jost Variable", sans-serif`;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(p.el, p.x, p.y + r * 0.04);
            }
          },
        });
      }

      items.sort((m, n) => m.z - n.z).forEach((it) => it.paint());
    };

    const loop = (t: number) => {
      const dt = Math.min(t - (lastT || t), 50) / 1000;
      lastT = t;
      if (!dragging) {
        a.vx *= 0.94;
        a.vy *= 0.94;
        a.x += a.vx;
        a.y += a.vy + (still || opts.current.paused ? 0 : dt * 0.45);
      }
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    const seen = new IntersectionObserver(([entry]) => {
      const now = entry.isIntersecting;
      if (now && !visible) {
        visible = true;
        lastT = 0;
        raf = requestAnimationFrame(loop);
      } else if (!now) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    seen.observe(canvas);

    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      a.vy = (e.clientX - lastX) * 0.009;
      a.vx = (e.clientY - lastY) * 0.009;
      a.y += a.vy;
      a.x += a.vx;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const up = () => {
      dragging = false;
    };
    const key = (e: KeyboardEvent) => {
      const d: Record<string, [number, number]> = {
        ArrowLeft: [0, -0.05],
        ArrowRight: [0, 0.05],
        ArrowUp: [-0.05, 0],
        ArrowDown: [0.05, 0],
      };
      const v = d[e.key];
      if (!v) return;
      e.preventDefault();
      a.vx += v[0];
      a.vy += v[1];
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("keydown", key);
    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      seen.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("keydown", key);
    };
  }, [molecule, fill]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      tabIndex={0}
      className={cn("block touch-pan-y cursor-grab active:cursor-grabbing", className)}
    />
  );
}
