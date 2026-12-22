import { cn } from "../utils/cn";

export interface Node {
  /** подпись группы; «ring» рисует бензольное кольцо */
  t: string;
  x: number;
  y: number;
  mark?: "carrier" | "neighbour" | "oh";
}

export type Bond = [from: number, to: number, kind?: "double" | "wedge" | "dash"];

export interface StructData {
  nodes: Node[];
  bonds: Bond[];
}

const SIZE = 23;
const RING = 27;

export const labelWidth = (t: string) =>
  [...t].reduce((w, ch) => w + (/\d/.test(ch) ? 10 : ch === "*" ? 9 : 17.5), 0);

function trim(n: Node, ux: number, uy: number) {
  if (n.t === "ring") return RING;
  const pad = n.mark === "carrier" || n.mark === "neighbour" ? 6 : 0;
  const hw = labelWidth(n.t) / 2 + 4 + pad;
  const hh = 14 + pad;
  return Math.min(hw / Math.max(Math.abs(ux), 1e-6), hh / Math.max(Math.abs(uy), 1e-6));
}

export function Label({ t, x, y, className }: { t: string; x: number; y: number; className?: string }) {
  return (
    <text x={x} y={y + 8} textAnchor="middle" fontSize={SIZE} fontWeight={600} className={cn("fill-current", className)}>
      {[...t].map((ch, i, all) => {
        const small = /\d/.test(ch);
        const after = i > 0 && /\d/.test(all[i - 1]);
        return (
          <tspan key={i} fontSize={small ? 15 : SIZE} dy={small && !after ? 6 : !small && after ? -6 : 0}>
            {ch}
          </tspan>
        );
      })}
    </text>
  );
}

export function StructBody({ nodes, bonds }: StructData) {
  return (
    <>
      {nodes.map((n, i) => {
        if (n.mark !== "carrier" && n.mark !== "neighbour") return null;
        const w = labelWidth(n.t) + 18;
        return (
          <rect
            key={i}
            x={n.x - w / 2}
            y={n.y - 20}
            width={w}
            height={40}
            rx={20}
            fill={n.mark === "carrier" ? "#cf3d00" : "none"}
            stroke={n.mark === "carrier" ? "none" : "currentColor"}
            strokeWidth={2}
            strokeDasharray={n.mark === "neighbour" ? "4 4" : undefined}
          />
        );
      })}
      {bonds.map(([a, b, kind], i) => {
        const p = nodes[a];
        const q = nodes[b];
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        const ux = (q.x - p.x) / d;
        const uy = (q.y - p.y) / d;
        const s = trim(p, ux, uy);
        const e = trim(q, -ux, -uy);
        const [x1, y1, x2, y2] = [p.x + ux * s, p.y + uy * s, q.x - ux * e, q.y - uy * e];
        const [nx, ny] = [-uy, ux];
        if (kind === "wedge") {
          return (
            <polygon
              key={i}
              fill="currentColor"
              points={`${x1},${y1} ${x2 + nx * 6},${y2 + ny * 6} ${x2 - nx * 6},${y2 - ny * 6}`}
            />
          );
        }
        if (kind === "dash") {
          return (
            <g key={i} stroke="currentColor" strokeWidth={2.4}>
              {[0.05, 0.28, 0.51, 0.74, 0.97].map((k) => {
                const x = x1 + (x2 - x1) * k;
                const y = y1 + (y2 - y1) * k;
                const h = 1.5 + 5 * k;
                return <line key={k} x1={x + nx * h} y1={y + ny * h} x2={x - nx * h} y2={y - ny * h} />;
              })}
            </g>
          );
        }
        const offs = kind === "double" ? [-3.5, 3.5] : [0];
        return offs.map((o) => (
          <line
            key={`${i}${o}`}
            x1={x1 + nx * o}
            y1={y1 + ny * o}
            x2={x2 + nx * o}
            y2={y2 + ny * o}
            stroke="currentColor"
            strokeWidth={2.6}
          />
        ));
      })}
      {nodes.map((n, i) =>
        n.t === "ring" ? (
          <g key={i} fill="none" stroke="currentColor" strokeWidth={2.6}>
            <polygon
              points={[0, 1, 2, 3, 4, 5]
                .map((k) => {
                  const a = (Math.PI / 3) * k;
                  return `${n.x + RING * Math.cos(a)},${n.y + RING * Math.sin(a)}`;
                })
                .join(" ")}
            />
            <circle cx={n.x} cy={n.y} r={15} />
          </g>
        ) : (
          <Label
            key={i}
            t={n.t}
            x={n.x}
            y={n.y}
            className={n.mark === "carrier" ? "fill-white" : n.mark === "oh" ? "fill-ember" : undefined}
          />
        ),
      )}
    </>
  );
}

/** Структурная формула. Размер подгоняется под содержимое, без растягивания. */
export function Struct({ data, label, className }: { data: StructData; label: string; className?: string }) {
  const half = (n: Node) => (n.t === "ring" ? RING + 3 : labelWidth(n.t) / 2 + (n.mark === "carrier" || n.mark === "neighbour" ? 11 : 1));
  const x0 = Math.min(...data.nodes.map((n) => n.x - half(n)));
  const x1 = Math.max(...data.nodes.map((n) => n.x + half(n)));
  const y0 = Math.min(...data.nodes.map((n) => n.y - (n.t === "ring" ? 28 : 22)));
  const y1 = Math.max(...data.nodes.map((n) => n.y + (n.t === "ring" ? 28 : 22)));
  return (
    <svg
      viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`}
      width={x1 - x0}
      height={y1 - y0}
      role="img"
      aria-label={label}
      className={cn("h-auto max-w-full", className)}
    >
      <StructBody {...data} />
    </svg>
  );
}

/** Прямая цепь из групп с боковыми ответвлениями вверх и вниз. */
export function chain(
  groups: string[],
  extra: { at: number; t: string; up?: boolean; mark?: Node["mark"] }[] = [],
  marks: Record<number, Node["mark"]> = {},
  gap = 74,
): StructData {
  const nodes: Node[] = groups.map((t, i) => ({
    t,
    x: i * gap,
    y: 0,
    mark: marks[i] ?? (t === "OH" || t === "HO" ? "oh" : undefined),
  }));
  const bonds: Bond[] = groups.slice(1).map((_, i) => [i, i + 1]);
  for (const e of extra) {
    nodes.push({ t: e.t, x: e.at * gap, y: e.up ? -62 : 62, mark: e.mark ?? (e.t === "OH" ? "oh" : undefined) });
    bonds.push([e.at, nodes.length - 1]);
  }
  return { nodes, bonds };
}
