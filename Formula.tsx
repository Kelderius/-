import { Fragment, type ReactNode } from "react";
import { cn } from "../utils/cn";

/** Превращает «C2H5OH» в запись с нижними индексами. Коэффициенты впереди не трогает. */
export function chem(text: string): ReactNode {
  return text.split(/([A-Za-z)]\d+)/).map((part, i) =>
    i % 2 ? (
      <Fragment key={i}>
        {part[0]}
        <sub>{part.slice(1)}</sub>
      </Fragment>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function F({ children, className }: { children: string; className?: string }) {
  return <span className={cn("whitespace-nowrap", className)}>{chem(children)}</span>;
}

function Arrow({ both, over }: { both?: boolean; over?: string }) {
  return (
    <span className="inline-flex flex-col items-center px-1 leading-none">
      {over && <span className="mb-1 text-[0.66em] font-medium whitespace-nowrap">{chem(over)}</span>}
      <svg
        viewBox="0 0 64 16"
        preserveAspectRatio="none"
        className="mb-[0.42em] h-[0.52em] w-full min-w-[2.6em]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        role="img"
        aria-label={both ? "обратимо превращается в" : "превращается в"}
      >
        {both ? (
          <path d="M2 5h60l-8-4M62 11H2l8 4" />
        ) : (
          <path d="M2 8h60m-9-6 9 6-9 6" />
        )}
      </svg>
    </span>
  );
}

/** Уравнение: «->» необратимо, «<->» обратимо, «^» выделение газа. */
export function Equation({
  children,
  over,
  className,
}: {
  children: string;
  over?: string;
  className?: string;
}) {
  const both = children.includes("<->");
  const [left, right] = children.split(both ? "<->" : "->").map((s) => s.trim());
  const side = (s: string) =>
    s.split(" + ").map((term, i) => (
      <span key={i} className="whitespace-nowrap">
        {i > 0 && <span className="pr-[0.35em]">+</span>}
        {chem(term.replace("^", ""))}
        {term.endsWith("^") && (
          <svg
            viewBox="0 0 10 20"
            className="ml-[0.15em] inline h-[0.75em] align-baseline"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            role="img"
            aria-label="газ"
          >
            <path d="M5 20V2M1 7l4-5 4 5" />
          </svg>
        )}
      </span>
    ));
  return (
    <span className={cn("inline-flex flex-wrap items-end gap-x-[0.35em] gap-y-2", className)}>
      {side(left)}
      <Arrow both={both} over={over} />
      {side(right)}
    </span>
  );
}
