import { useEffect, useMemo, useState } from "react";
import { F } from "../components/Formula";
import { Molecule3D } from "../components/Molecule3D";
import { Highlight, Rise, SectionHead, Streaks } from "../components/Bits";
import { buildLinearAlcohol, MOLECULES, type Molecule } from "../lib/molecule";
import { cn } from "../utils/cn";

const LINKS = [
  ["definition", "Определение", "01. Определение"],
  ["classes", "Классификация", "02. Классификация"],
  ["series", "Гомологи", "03. Гомологический ряд"],
  ["naming", "Номенклатура", "04. Номенклатура"],
  ["isomers", "Изомерия", "05. Изомерия"],
  ["physical", "Физ. свойства", "06. Физические свойства"],
  ["chemical", "Хим. свойства", "07. Химические свойства"],
  ["making", "Получение", "08. Получение и применение"],
  ["body", "Организм", "09. Влияние на организм"],
  ["quiz", "Тест", "10. Проверка знаний"],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("definition");

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let cur = "definition";
      for (const [id] of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) cur = id;
      }
      setActive(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className="header-ground sticky top-0 z-30 text-white shadow-[0_6px_22px_rgba(168,48,0,0.2)] backdrop-blur-md">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            onClick={() => setOpen(false)}
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
                <circle cx="8" cy="14" r="4" fill="#ffc53d" stroke="none" />
                <circle cx="17" cy="9" r="3" fill="#fff" stroke="none" />
                <path d="M11 12.2 14.5 10.2" strokeLinecap="round" />
              </svg>
            </span>
            <span>Спирты</span>
          </a>

          <nav aria-label="Разделы" className="hidden items-center gap-1.5 xl:gap-2 lg:flex">
            {LINKS.slice(0, 8).map(([id, name]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-all duration-200",
                  active === id
                    ? "bg-sun text-bark shadow-sm"
                    : "border border-white/15 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/22",
                )}
              >
                {name}
              </a>
            ))}
            <a
              href="#quiz"
              aria-current={active === "quiz" ? "location" : undefined}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-all duration-200",
                active === "quiz"
                  ? "bg-sun text-bark shadow-sm"
                  : "border border-sun/60 bg-sun/20 text-white hover:-translate-y-0.5 hover:bg-sun/35",
              )}
            >
              Тест
            </a>
          </nav>

          <button
            type="button"
            className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 lg:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={cn("h-0.5 w-5 rounded-full bg-white transition-transform", open && "translate-y-2 rotate-45")} />
            <span className={cn("h-0.5 w-5 rounded-full bg-white transition-opacity", open && "opacity-0")} />
            <span className={cn("h-0.5 w-5 rounded-full bg-white transition-transform", open && "-translate-y-2 -rotate-45")} />
          </button>
        </div>

        {open && (
          <nav
            id="menu"
            aria-label="Разделы"
            className="wrap grid grid-cols-2 gap-2 border-t border-white/15 pt-3 pb-5 sm:grid-cols-3 lg:hidden"
          >
            {LINKS.map(([id, name]) => (
              <a
                key={id}
                href={`#${id}`}
                className={cn(
                  "rounded-full px-4 py-2 text-center text-sm font-semibold transition-colors",
                  active === id ? "bg-sun text-bark" : "bg-white/12 text-white hover:bg-white/22",
                )}
                onClick={() => setOpen(false)}
              >
                {name}
              </a>
            ))}
          </nav>
        )}

        <div className="h-[3px] w-full bg-black/15" aria-hidden>
          <div className="progress h-full bg-sun" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      {/* Вертикальные точки навигации слева на широких экранах */}
      <aside
        aria-label="Быстрый переход по разделам"
        className="fixed top-1/2 left-5 z-20 hidden -translate-y-1/2 flex-col gap-3.5 min-[1360px]:flex"
      >
        {LINKS.map(([id, , full]) => (
          <a
            key={id}
            href={`#${id}`}
            data-title={full}
            aria-label={full}
            className={cn("section-dot", active === id && "active")}
          />
        ))}
      </aside>

      {/* Плавающая кнопка «Наверх» */}
      <a
        href="#top"
        aria-label="Вернуться в начало"
        className={cn(
          "fixed right-5 bottom-5 z-20 flex size-12 items-center justify-center rounded-full border border-white/25 bg-[linear-gradient(135deg,#a83000,#cf3d00)] text-white shadow-[0_8px_22px_rgba(168,48,0,0.4)] transition-all duration-300 hover:scale-105",
          scrolled ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </>
  );
}

const HERO_MODELS: { id: string; name: string; formula: string; m: Molecule; note: string }[] = [
  { id: "ethanol", name: "Этанол", formula: "C2H5OH", m: MOLECULES.ethanol, note: "одноатомный · первичный" },
  { id: "methanol", name: "Метанол", formula: "CH3OH", m: MOLECULES.methanol, note: "первый в ряду" },
  { id: "glycol", name: "Этиленгликоль", formula: "HOCH2CH2OH", m: MOLECULES.glycol, note: "двухатомный · диол" },
  { id: "glycerin", name: "Глицерин", formula: "C3H5(OH)3", m: MOLECULES.glycerin, note: "трёхатомный · триол" },
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [labels, setLabels] = useState(false);
  const [paused, setPaused] = useState(false);
  const cur = HERO_MODELS[idx];

  return (
    <div id="top" className="wrap pt-5 sm:pt-7">
      <section className="hero-ground relative isolate overflow-hidden rounded-[26px] p-6 text-white shadow-[0_24px_56px_rgba(168,48,0,0.24)] sm:rounded-[32px] sm:p-10 lg:p-12">
        <Streaks className="absolute right-0 bottom-0 -z-10 w-[clamp(11rem,28vw,25rem)] opacity-75" />

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-bark/28 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase ring-1 ring-white/25 backdrop-blur-xs">
              <span className="size-2 rounded-full bg-sun" aria-hidden />
              Органическая химия · Презентация
            </p>
            <h1 className="mt-4 text-[clamp(3.1rem,9vw,6.4rem)] leading-[0.9] font-bold tracking-tight uppercase">
              Спирты
            </h1>
            <p className="mt-4 max-w-[34rem] text-[clamp(1.08rem,1.8vw,1.32rem)] leading-snug font-medium text-cream">
              Строение, классификация, номенклатура, изомерия, физические и химические свойства, получение и влияние на
              организм.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-black/18 px-4 py-3 ring-1 ring-white/15 backdrop-blur-sm">
                <p className="text-xs font-medium text-cream/80">Группа</p>
                <p className="mt-0.5 text-lg font-bold text-sun">–OH (гидроксил)</p>
              </div>
              <div className="rounded-2xl bg-black/18 px-4 py-3 ring-1 ring-white/15 backdrop-blur-sm">
                <p className="text-xs font-medium text-cream/80">Общая формула</p>
                <p className="mt-0.5 text-lg font-bold text-white">
                  C<sub>n</sub>H<sub>2n+1</sub>OH
                </p>
              </div>
              <div className="rounded-2xl bg-black/18 px-4 py-3 ring-1 ring-white/15 backdrop-blur-sm">
                <p className="text-xs font-medium text-cream/80">Автор работы</p>
                <p className="mt-0.5 text-lg font-bold text-white">Лиясов Леонид</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#definition"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-coal shadow-md transition-transform hover:-translate-y-0.5"
              >
                Изучить материал
              </a>
              <a
                href="#quiz"
                className="rounded-full border border-white/40 bg-white/12 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/22"
              >
                Пройти тест (8 вопросов)
              </a>
            </div>
          </div>

          {/* 3D лаборатория */}
          <div className="rounded-[24px] bg-bark/35 p-4 ring-1 ring-white/20 backdrop-blur-md sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div>
                <p className="font-bold text-white">
                  {cur.name}{" "}
                  <span className="text-sun">
                    <F>{cur.formula}</F>
                  </span>
                </p>
                <p className="text-xs text-cream/80">{cur.note}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  aria-pressed={labels}
                  onClick={() => setLabels((v) => !v)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-bold transition-colors",
                    labels ? "border-sun bg-sun text-bark" : "border-white/35 text-white hover:bg-white/15",
                  )}
                >
                  {labels ? "Скрыть C·O·H" : "Подписать C·O·H"}
                </button>
                <button
                  type="button"
                  aria-pressed={paused}
                  onClick={() => setPaused((v) => !v)}
                  className="rounded-full border border-white/35 px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-white/15"
                >
                  {paused ? "Крутить" : "Пауза"}
                </button>
              </div>
            </div>

            <div className="relative mt-2 h-[15.5rem] w-full sm:h-[18.5rem]">
              <Molecule3D
                molecule={cur.m}
                label={`Объёмная модель: ${cur.name}. Вращается мышью, пальцем или стрелками`}
                className="h-full w-full"
                fill={idx >= 2 ? 0.94 : 0.9}
                showLabels={labels}
                paused={paused}
              />
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Выбор 3D-модели спирта">
              {HERO_MODELS.map((m, k) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={k === idx}
                  onClick={() => setIdx(k)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm",
                    k === idx ? "bg-sun text-bark" : "bg-white/12 text-white hover:bg-white/22",
                  )}
                >
                  {m.name}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-xs text-cream/85">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-bark ring-1 ring-white/40" /> C — углерод
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#d8210a] ring-1 ring-white/40" /> O — кислород
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-cream ring-1 ring-white/40" /> H — водород
                </span>
              </div>
              <span className="opacity-80">крутите модель мышью или пальцем</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const DATA_BY_N: { name: string; boil: string; state: string; sol: string }[] = [
  { name: "метанол", boil: "65 °C", state: "подвижная жидкость", sol: "неограниченная" },
  { name: "этанол", boil: "78 °C", state: "подвижная жидкость", sol: "неограниченная" },
  { name: "пропанол-1", boil: "97 °C", state: "жидкость", sol: "неограниченная" },
  { name: "бутанол-1", boil: "118 °C", state: "жидкость", sol: "≈ 8 г / 100 г воды" },
  { name: "пентанол-1", boil: "138 °C", state: "маслянистая жидкость", sol: "≈ 2 г / 100 г воды" },
  { name: "гексанол-1", boil: "157 °C", state: "маслянистая жидкость", sol: "≈ 0,6 г / 100 г воды" },
  { name: "гептанол-1", boil: "176 °C", state: "маслянистая жидкость", sol: "очень малая" },
  { name: "октанол-1", boil: "195 °C", state: "вязкая жидкость", sol: "почти нерастворим" },
  { name: "нонанол-1", boil: "213 °C", state: "вязкая жидкость", sol: "почти нерастворим" },
  { name: "деканол-1", boil: "231 °C", state: "вязкая жидкость", sol: "нерастворим" },
  { name: "ундеканол-1", boil: "243 °C", state: "вязкая жидкость", sol: "нерастворим" },
  { name: "додеканол-1", boil: "259 °C", state: "твёрдое (t пл. 24 °C)", sol: "нерастворим" },
];

function GeneralFormula() {
  const [n, setN] = useState(2);
  const [show3D, setShow3D] = useState(true);
  const h = 2 * n + 1;
  const info = DATA_BY_N[n - 1];
  const mol3d = useMemo(() => buildLinearAlcohol(n), [n]);

  const W = 640;
  const gap = Math.min(76, (W - 76) / n);
  const x0 = 28;
  const y = (i: number) => (i % 2 ? 32 : 76);

  return (
    <div className="rounded-[24px] border border-ember/15 bg-[linear-gradient(155deg,#fffbf2,#ffefcf)] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[clamp(2.5rem,7vw,4.5rem)] leading-none font-bold text-bark tabular-nums" aria-live="polite">
            C{n > 1 && <sub>{n}</sub>}H<sub>{h}</sub>
            <span className="text-ember">OH</span>
          </p>
          <p className="mt-2 text-xl font-bold text-bark">
            {info.name}, <span className="text-ember">M = {14 * n + 18} г/моль</span>
          </p>
        </div>
        <div className="flex rounded-full border border-ember/25 bg-white p-1 text-xs font-bold">
          <button
            type="button"
            aria-pressed={show3D}
            onClick={() => setShow3D(true)}
            className={cn("rounded-full px-3 py-1 transition-colors", show3D ? "bg-ember text-white" : "text-bark")}
          >
            3D-модель
          </button>
          <button
            type="button"
            aria-pressed={!show3D}
            onClick={() => setShow3D(false)}
            className={cn("rounded-full px-3 py-1 transition-colors", !show3D ? "bg-ember text-white" : "text-bark")}
          >
            Схема цепи
          </button>
        </div>
      </div>

      {show3D ? (
        <div className="mt-4 h-52 w-full rounded-2xl bg-[linear-gradient(25deg,#cf3d00,#f5a92f_65%,#ffc53d)] sm:h-56">
          <Molecule3D
            molecule={mol3d}
            label={`Объёмная модель спирта ${info.name}`}
            className="h-full w-full"
            fill={n <= 3 ? 0.88 : 0.94}
            showLabels={n <= 4}
          />
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} 108`} className="mt-5 h-52 w-full rounded-2xl bg-white/80 p-3 sm:h-56" aria-hidden>
          <g stroke="currentColor" strokeWidth={5} strokeLinecap="round">
            {Array.from({ length: n }, (_, i) => (
              <line
                key={i}
                x1={x0 + i * gap}
                y1={y(i)}
                x2={x0 + (i + 1) * gap}
                y2={y(i + 1)}
                className={i === n - 1 ? "stroke-ember" : undefined}
              />
            ))}
          </g>
          {Array.from({ length: n }, (_, i) => (
            <g key={i}>
              <circle cx={x0 + i * gap} cy={y(i)} r={n <= 5 ? 16 : 12} className="fill-bark" />
              {n <= 5 && (
                <text x={x0 + i * gap} y={y(i) + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff4da">
                  {i === 0 ? "CH₃" : "CH₂"}
                </text>
              )}
            </g>
          ))}
          <circle cx={x0 + n * gap} cy={y(n)} r={22} className="fill-ember" />
          <text x={x0 + n * gap} y={y(n) + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill="#fff">
            OH
          </text>
        </svg>
      )}

      <div className="mt-5 flex items-center justify-between gap-4">
        <label htmlFor="n" className="text-base font-medium text-bark sm:text-lg">
          Число атомов углерода: <strong className="font-bold text-ember">n = {n}</strong>
        </label>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Уменьшить n"
            disabled={n <= 1}
            onClick={() => setN((v) => Math.max(1, v - 1))}
            className="flex size-9 items-center justify-center rounded-xl border-2 border-bark/25 bg-white font-bold text-bark transition-colors hover:border-ember hover:bg-ember hover:text-white disabled:opacity-35"
          >
            −
          </button>
          <button
            type="button"
            aria-label="Увеличить n"
            disabled={n >= 12}
            onClick={() => setN((v) => Math.min(12, v + 1))}
            className="flex size-9 items-center justify-center rounded-xl border-2 border-bark/25 bg-white font-bold text-bark transition-colors hover:border-ember hover:bg-ember hover:text-white disabled:opacity-35"
          >
            +
          </button>
        </div>
      </div>

      <input
        id="n"
        type="range"
        min={1}
        max={12}
        value={n}
        onChange={(e) => setN(+e.target.value)}
        style={{ "--fill": `${((n - 1) / 11) * 100}%` } as React.CSSProperties}
        className="range-slider mt-1"
      />

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-3 shadow-xs">
          <p className="text-xs font-medium opacity-70">При 20 °C</p>
          <p className="mt-0.5 text-sm font-bold text-bark">{info.state}</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-xs">
          <p className="text-xs font-medium opacity-70">t кипения</p>
          <p className="mt-0.5 text-sm font-bold text-ember">{info.boil}</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-xs">
          <p className="text-xs font-medium opacity-70">В воде</p>
          <p className="mt-0.5 text-sm font-bold text-bark">{info.sol}</p>
        </div>
      </div>
    </div>
  );
}

function PolarityDiagram() {
  return (
    <div className="mt-6 rounded-2xl border border-ember/15 bg-cream/65 p-5">
      <p className="text-sm font-bold tracking-wide text-coal uppercase">Полярность связей в группе –OH</p>
      <svg viewBox="0 0 460 112" className="mt-2 w-full max-w-[27rem]" role="img" aria-label="Смещение электронной плотности к атому кислорода">
        <g fontSize={13.5} fontWeight={600} textAnchor="middle">
          <text x={55} y={22} className="fill-bark/75">ЭО = 2,55</text>
          <text x={225} y={22} className="fill-ember">ЭО = 3,44</text>
          <text x={395} y={22} className="fill-bark/75">ЭО = 2,20</text>
        </g>
        <g stroke="currentColor" strokeWidth={4}>
          <line x1={88} y1={58} x2={192} y2={58} />
          <line x1={258} y1={58} x2={364} y2={58} />
        </g>
        <path d="M132 50l14 8-14 8" fill="none" stroke="#cf3d00" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M318 50l-14 8 14 8" fill="none" stroke="#cf3d00" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={55} cy={58} r={23} className="fill-bark" />
        <circle cx={225} cy={58} r={25} className="fill-ember" />
        <circle cx={395} cy={58} r={20} fill="#fff" stroke="currentColor" strokeWidth={3} />
        <g fontSize={21} fontWeight={700} textAnchor="middle">
          <text x={55} y={65} fill="#fff">C</text>
          <text x={225} y={65} fill="#fff">O</text>
          <text x={395} y={65} className="fill-bark">H</text>
        </g>
        <g fontSize={16} fontWeight={700} textAnchor="middle">
          <text x={55} y={104} className="fill-bark">δ⁺</text>
          <text x={225} y={104} className="fill-ember">δ⁻</text>
          <text x={395} y={104} className="fill-bark">δ⁺</text>
        </g>
      </svg>
      <p className="mt-1.5 text-sm">
        Кислород сильнее притягивает электроны, поэтому на нём возникает заряд δ⁻, а связи <F>C–O</F> и <F>O–H</F>{" "}
        становятся полярными и реакционноспособными.
      </p>
    </div>
  );
}

export function Definition() {
  return (
    <div className="wrap">
      <section id="definition" className="page">
        <Rise>
          <SectionHead num="01" title="Что такое спирты" />
        </Rise>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Rise>
            <Highlight badge="OH" title="Определение">
              <p className="text-lg font-medium text-bark">
                <strong>Спирты</strong> – органические соединения, в молекулах которых одна или несколько
                гидроксильных групп <F>–OH</F> связаны с насыщенными атомами углерода.
              </p>
            </Highlight>

            <p className="mt-5">
              Насыщенный атом углерода образует только одинарные σ-связи (sp³-гибридизация). Функциональная группа
              спиртов – <strong className="font-semibold text-coal">гидроксил –OH</strong>.
            </p>
            <p className="mt-4">
              Общая формула предельных одноатомных спиртов:{" "}
              <strong className="font-semibold whitespace-nowrap text-coal">
                C<sub>n</sub>H<sub>2n+1</sub>OH
              </strong>{" "}
              (n ≥ 1) или{" "}
              <strong className="font-semibold whitespace-nowrap text-coal">
                C<sub>n</sub>H<sub>2n+2</sub>O
              </strong>
              .
            </p>

            <PolarityDiagram />
          </Rise>

          <Rise delay={100}>
            <GeneralFormula />
          </Rise>
        </div>
      </section>
    </div>
  );
}
