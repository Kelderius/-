import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

export function useSeen<T extends Element>(margin = "0px 0px -8% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} data-in={seen} style={{ transitionDelay: `${delay}ms` }} className={cn("rise", className)}>
      {children}
    </div>
  );
}

/** Диагональные линии со слайда презентации. */
export function Streaks({ className }: { className?: string }) {
  const [ref, seen] = useSeen<SVGSVGElement>();
  const lines: [number, number, number, number, number][] = [
    [0, 505, 471, 34, 2],
    [195, 302, 471, 26, 6],
    [171, 349, 471, 49, 2.4],
    [326, 144, 471, 0, 2.4],
    [271, 314, 471, 114, 6],
  ];
  return (
    <svg ref={ref} data-in={seen} viewBox="0 0 471 508" fill="none" stroke="#fff" aria-hidden className={cn("pointer-events-none", className)}>
      {lines.map(([x1, y1, x2, y2, w], i) => (
        <line
          key={i}
          {...{ x1, y1, x2, y2 }}
          strokeWidth={w}
          strokeLinecap="round"
          pathLength={1}
          className="streak"
          style={{ animationDelay: `${200 + i * 120}ms` }}
        />
      ))}
    </svg>
  );
}

export function TableScroll({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="mb-2 text-xs font-semibold tracking-wide text-ember uppercase md:hidden" aria-hidden>
        ← прокрутите таблицу вбок →
      </p>
      <div className="table-shell">
        <div className="scroll-x" role="region" aria-label={label} tabIndex={0}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function SectionHead({ num, title, lead }: { num: string; title: string; lead?: string }) {
  return (
    <div>
      <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-1 text-xs font-bold tracking-wider text-coal uppercase">
        Раздел {num}
      </p>
      <h2>{title}</h2>
      {lead && <p className="mt-5 max-w-[46rem] text-lg">{lead}</p>}
    </div>
  );
}

export function Highlight({
  badge = "!",
  title,
  children,
  className,
}: {
  badge?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("highlight", className)}>
      <span className="highlight-badge" aria-hidden>
        {badge}
      </span>
      {title && <p className="mb-1.5 text-lg font-bold text-coal">{title}</p>}
      <div className="text-soft">{children}</div>
    </div>
  );
}

export function Preloader() {
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPct(100);
      setHidden(true);
      return;
    }
    let cur = 0;
    const t = window.setInterval(() => {
      cur = Math.min(100, cur + Math.floor(Math.random() * 14) + 12);
      setPct(cur);
      if (cur >= 100) {
        window.clearInterval(t);
        window.setTimeout(() => setHidden(true), 220);
      }
    }, 55);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div
      aria-hidden={hidden}
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[linear-gradient(145deg,#9a2a00_0%,#cf3d00_55%,#e57012_100%)] text-white transition-all duration-500",
        hidden ? "pointer-events-none invisible opacity-0" : "visible opacity-100",
      )}
    >
      <div className="w-[min(86%,21rem)] text-center">
        <div className="loader-spinner" />
        <p className="text-2xl font-bold tracking-tight text-white">Спирты</p>
        <p className="mt-1.5 text-sm text-cream/85">Строение, изомерия, свойства и 3D-модели</p>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#ffc53d,#fff4da)] transition-[width] duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-cream/85">
          <span>Загрузка материалов</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
  );
}
