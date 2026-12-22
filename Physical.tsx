import { useState } from "react";
import { Highlight, Rise, SectionHead, useSeen } from "../components/Bits";
import { cn } from "../utils/cn";

const PAIRS: [string, number, number, string, number, number][] = [
  ["метанол", 32, 65, "этан", 30, -89],
  ["этанол", 46, 78, "пропан", 44, -42],
  ["пропанол-1", 60, 97, "бутан", 58, -0.5],
  ["бутанол-1", 74, 118, "пентан", 72, 36],
  ["пентанол-1", 88, 138, "гексан", 86, 69],
];
const pos = (t: number) => ((t + 105) / 260) * 100;
const deg = (t: number) => String(t).replace("-", "−").replace(".", ",");

function BoilingChart() {
  const [ref, seen] = useSeen<HTMLDivElement>("0px 0px -20% 0px");
  const ticks = [-100, -50, 0, 50, 100, 150];

  return (
    <div ref={ref} className="rounded-[22px] border border-ember/15 bg-cream/60 p-5 sm:p-7">
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
        <span className="flex items-center gap-2.5">
          <span className="size-3.5 rounded-full bg-ember" /> спирт
        </span>
        <span className="flex items-center gap-2.5">
          <span className="size-3.5 rounded-full border-[3px] border-bark bg-white" /> алкан близкой массы
        </span>
      </div>

      <div className="relative mt-6">
        <div className="absolute inset-y-0 border-l-2 border-dashed border-bark/40" style={{ left: `${pos(20)}%` }} aria-hidden />
        <ul>
          {PAIRS.map(([a, ma, ta, b, mb, tb], i) => {
            const diff = Math.round(ta - tb);
            return (
              <li key={a} className="relative pb-7">
                <p className="relative flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base">
                  <span className="pr-2">
                    <strong className="font-bold text-bark">{a}</strong> и {b} ({ma} и {mb} г/моль)
                  </span>
                  <span
                    className={cn(
                      "rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-ember shadow-xs transition-opacity duration-500",
                      seen ? "opacity-100" : "opacity-0",
                    )}
                    style={{ transitionDelay: `${750 + i * 110}ms` }}
                  >
                    Δ = +{diff}°
                  </span>
                </p>
                <div className="relative mt-2 h-5">
                  <div
                    className="absolute top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-ember transition-[width] duration-[1300ms] ease-settle"
                    style={{
                      left: `${pos(tb)}%`,
                      width: seen ? `${pos(ta) - pos(tb)}%` : "0%",
                      transitionDelay: `${i * 110}ms`,
                    }}
                  />
                  <span
                    className="absolute top-0 size-5 -translate-x-1/2 rounded-full border-[3px] border-bark bg-white"
                    style={{ left: `${pos(tb)}%` }}
                  />
                  <span
                    className="absolute top-0 size-5 -translate-x-1/2 rounded-full bg-ember shadow-xs transition-[left] duration-[1300ms] ease-settle"
                    style={{ left: `${pos(seen ? ta : tb)}%`, transitionDelay: `${i * 110}ms` }}
                  />
                </div>
                <div className="relative h-6 text-sm font-bold tabular-nums">
                  <span className="absolute -translate-x-1/2 whitespace-nowrap text-bark" style={{ left: `${pos(tb)}%` }}>
                    {deg(tb)}°
                  </span>
                  <span
                    className={cn(
                      "absolute -translate-x-1/2 whitespace-nowrap text-ember transition-opacity duration-500",
                      seen ? "opacity-100" : "opacity-0",
                    )}
                    style={{ left: `${pos(ta)}%`, transitionDelay: `${650 + i * 110}ms` }}
                  >
                    {deg(ta)}°
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="relative mt-1 h-6 border-t border-bark/25 text-xs font-semibold tabular-nums opacity-70" aria-hidden>
          {ticks.map((t) => (
            <span key={t} className="absolute top-1.5 -translate-x-1/2" style={{ left: `${pos(t)}%` }}>
              {deg(t)}°
            </span>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm font-medium">
        Пунктир – комнатная температура (20 °C). Слева от пунктира вещество находится в газообразном состоянии, справа –
        в жидком.
      </p>
    </div>
  );
}

function HydrogenBonds() {
  const [mode, setMode] = useState<"alcohol" | "water">("alcohol");
  const mol = [
    [60, 78],
    [220, 130],
    [380, 78],
  ];

  return (
    <div className="rounded-[22px] border border-ember/15 bg-cream/60 p-5">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Тип водородных связей">
        <button
          type="button"
          aria-pressed={mode === "alcohol"}
          onClick={() => setMode("alcohol")}
          className={cn(
            "rounded-full border-2 border-ember px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm",
            mode === "alcohol" ? "bg-ember text-white" : "bg-white text-ember hover:bg-sand/50",
          )}
        >
          Между молекулами спирта
        </button>
        <button
          type="button"
          aria-pressed={mode === "water"}
          onClick={() => setMode("water")}
          className={cn(
            "rounded-full border-2 border-ember px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm",
            mode === "water" ? "bg-ember text-white" : "bg-white text-ember hover:bg-sand/50",
          )}
        >
          Спирт и вода
        </button>
      </div>

      <svg
        viewBox="0 0 520 215"
        className="w-full rounded-2xl bg-white p-2 shadow-xs"
        role="img"
        aria-label={mode === "alcohol" ? "Водородные связи между молекулами спирта" : "Водородные связи между молекулами спирта и воды"}
      >
        {mol.map(([x, y], i) => {
          const next = mol[i + 1];
          const isWater = mode === "water" && i === 1;
          const hx = x + 58;
          const hy = y + (i % 2 ? -24 : 24);
          const rx = x - 16;
          const ry = i % 2 ? y + 56 : y - 52;
          return (
            <g key={x}>
              {next && (
                <line
                  x1={hx + 16}
                  y1={hy + (i % 2 ? -5 : 5)}
                  x2={next[0] - 24}
                  y2={next[1] + (i % 2 ? 8 : -8)}
                  stroke="#cf3d00"
                  strokeWidth={6}
                  strokeLinecap="round"
                  className="hbond"
                />
              )}
              <g stroke="currentColor" strokeWidth={5}>
                <line x1={x} y1={y} x2={hx} y2={hy} />
                <line x1={x} y1={y} x2={rx} y2={ry} />
              </g>
              <circle cx={x} cy={y} r={24} className={isWater ? "fill-cobalt" : "fill-ember"} />
              <circle cx={hx} cy={hy} r={16} fill="#fff4da" stroke="#431807" strokeWidth={2} />
              <circle cx={rx} cy={ry} r={isWater ? 16 : 18} fill={isWater ? "#fff4da" : "#2f1104"} stroke={isWater ? "#431807" : "none"} strokeWidth={2} />
              <g textAnchor="middle" fontWeight={700} fontSize={20}>
                <text x={x} y={y + 7} fill="#fff">
                  O
                </text>
                <text x={hx} y={hy + 7} className="fill-bark">
                  H
                </text>
                <text x={rx} y={ry + 7} className={isWater ? "fill-bark" : undefined} fill={isWater ? undefined : "#fff"}>
                  {isWater ? "H" : "R"}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      <p className="mt-3 text-sm font-medium" aria-live="polite">
        {mode === "alcohol"
          ? "Водородные связи (бегущие точки) скрепляют молекулы спирта друг с другом, поэтому они кипят намного выше алканов."
          : "Небольшие молекулы спирта легко встраиваются в сетку водородных связей воды H–O–H и неограниченно с ней смешиваются."}
      </p>
    </div>
  );
}

export function Physical() {
  return (
    <div className="wrap">
      <section id="physical" className="page">
        <Rise>
          <SectionHead num="06" title="Физические свойства" />
        </Rise>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
          <Rise>
            <Highlight badge="H" title="Почему среди спиртов нет газов?">
              <ul className="space-y-3">
                <li className="tri">
                  Низшие спирты – бесцветные жидкости с характерным запахом; высшие (примерно с C<sub>12</sub>) – твёрдые
                  вещества без запаха.
                </li>
                <li className="tri">
                  Метанол, этанол и пропанолы смешиваются с водой неограниченно; с ростом углеводородного радикала
                  растворимость падает.
                </li>
                <li className="tri">
                  Между молекулами образуются прочные водородные связи, поэтому температуры кипения заметно выше, чем у
                  алканов близкой молярной массы, а газообразных спиртов при обычных условиях нет.
                </li>
              </ul>
            </Highlight>

            <h3>Водородные связи в действии</h3>
            <HydrogenBonds />
          </Rise>

          <Rise delay={100}>
            <h3>Сравнение температур кипения (°C)</h3>
            <BoilingChart />
          </Rise>
        </div>
      </section>
    </div>
  );
}
