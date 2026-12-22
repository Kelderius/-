import { useState } from "react";
import { Highlight, Rise, SectionHead, TableScroll } from "../components/Bits";
import { F } from "../components/Formula";
import { Molecule3D } from "../components/Molecule3D";
import { chain, Struct, StructBody } from "../components/Struct";
import { MOLECULES, type Molecule } from "../lib/molecule";
import { cn } from "../utils/cn";

const SERIES_MAIN = [
  ["CH3OH", "метанол", "метиловый (древесный) спирт", "32", "65", "0,79", "неограниченно", "жидкость"],
  ["C2H5OH", "этанол", "этиловый (винный) спирт", "46", "78", "0,79", "неограниченно", "жидкость"],
  ["C3H7OH", "пропанол-1", "пропиловый спирт", "60", "97", "0,80", "неограниченно", "жидкость"],
  ["C4H9OH", "бутанол-1", "бутиловый спирт", "74", "118", "0,81", "≈ 8 г", "жидкость"],
  ["C5H11OH", "пентанол-1", "амиловый спирт", "88", "138", "0,81", "≈ 2 г", "жидкость"],
];

const SERIES_HIGHER = [
  ["C6H13OH", "гексанол-1", "гексиловый спирт", "102", "157", "0,82", "≈ 0,6 г", "жидкость"],
  ["C8H17OH", "октанол-1", "октиловый (каприловый)", "130", "195", "0,83", "почти нерастворим", "вязкая жидкость"],
  ["C10H21OH", "деканол-1", "дециловый спирт", "158", "231", "0,83", "нерастворим", "вязкая жидкость"],
  ["C12H25OH", "додеканол-1", "лауриловый спирт", "186", "259", "0,83", "нерастворим", "твёрдое (t пл. 24 °C)"],
];

export function Series() {
  const [more, setMore] = useState(false);
  const rows = more ? [...SERIES_MAIN, ...SERIES_HIGHER] : SERIES_MAIN;

  return (
    <div className="wrap">
      <section id="series" className="page">
        <Rise>
          <SectionHead
            num="03"
            title="Гомологический ряд"
            lead="Каждый следующий гомолог отличается от предыдущего на гомологическую разность –CH₂– (+14 г/моль). С ростом молярной массы закономерно повышается температура кипения и снижается растворимость в воде."
          />
        </Rise>

        <Rise className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="stat-card">
            <p className="text-3xl font-extrabold text-ember">
              <F>–CH2–</F>
            </p>
            <p className="mt-1 text-sm font-medium">гомологическая разность (+14 г/моль)</p>
          </div>
          <div className="stat-card">
            <p className="text-3xl font-extrabold text-ember">65 → 138 °C</p>
            <p className="mt-1 text-sm font-medium">рост температуры кипения от C₁ к C₅</p>
          </div>
          <div className="stat-card">
            <p className="text-3xl font-extrabold text-ember">0,79–0,83</p>
            <p className="mt-1 text-sm font-medium">плотность в г/см³ (легче воды)</p>
          </div>
        </Rise>

        <Rise className="mt-8">
          <TableScroll label="Гомологический ряд предельных одноатомных спиртов">
            <table className="data min-w-[66rem]">
              <thead>
                <tr>
                  <th scope="col">Формула</th>
                  <th scope="col">Название по ИЮПАК</th>
                  <th scope="col">Тривиальное название</th>
                  <th scope="col">M, г/моль</th>
                  <th scope="col">t кип., °C</th>
                  <th scope="col">Плотность, г/см³</th>
                  <th scope="col">В 100 г воды</th>
                  <th scope="col">Состояние (20 °C)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([f, name, old, m, t, d, s, st]) => (
                  <tr key={f}>
                    <th scope="row" className="text-xl font-bold text-coal">
                      <F>{f}</F>
                    </th>
                    <td className="font-semibold">{name}</td>
                    <td>{old}</td>
                    <td>{m}</td>
                    <td className="font-bold text-ember">{t}</td>
                    <td>{d}</td>
                    <td>{s}</td>
                    <td>{st}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              aria-expanded={more}
              onClick={() => setMore((v) => !v)}
              className="rounded-full border-2 border-ember px-5 py-2 text-sm font-bold text-ember transition-colors hover:bg-ember hover:text-white"
            >
              {more ? "Скрыть высшие спирты" : "Показать высшие спирты (до C₁₂)"}
            </button>
            <p className="text-sm opacity-80">Все перечисленные спирты легче воды и имеют плотность около 0,8 г/см³.</p>
          </div>
        </Rise>
      </section>
    </div>
  );
}

interface NamingExample {
  id: string;
  label: string;
  mol3d: Molecule;
  mol: ReturnType<typeof chain>;
  nums: [number, number][];
  chainRect: { x: number; w: number };
  subRect: { x: number; y: number; w: number };
  ohRect: { x: number; y: number; w: number };
  parts: [string, number][];
  steps: { title: string; text: string }[];
}

const EXAMPLES: NamingExample[] = [
  {
    id: "ex1",
    label: "3-метилбутанол-1",
    mol3d: MOLECULES.methyl3butan1ol,
    mol: chain(["CH3", "CH", "CH2", "CH2", "OH"], [{ at: 1, t: "CH3", up: true }], {}, 84),
    nums: [
      [0, 4],
      [84, 3],
      [168, 2],
      [252, 1],
    ],
    chainRect: { x: -28, w: 308 },
    subRect: { x: 51, y: -83, w: 66 },
    ohRect: { x: 307, y: -21, w: 58 },
    parts: [
      ["3-метил", 2],
      ["бутан", 0],
      ["ол-1", 3],
    ],
    steps: [
      {
        title: "Выбрать самую длинную цепь",
        text: "Ищем самую длинную углеродную цепь, обязательно содержащую группу –OH. Здесь в ней 4 атома углерода — основа «бутан».",
      },
      {
        title: "Пронумеровать с конца ближе к –OH",
        text: "Нумерацию всегда начинаем с того края цепи, к которому ближе группа –OH (при атоме C1).",
      },
      {
        title: "Указать заместители",
        text: "При третьем атоме углерода стоит метильная группа –CH₃. Записываем её положение и название: 3-метил.",
      },
      {
        title: "Добавить суффикс -ол и номер C",
        text: "К названию алкана добавляем суффикс -ол и номер атома углерода с группой –OH: 3-метилбутанол-1.",
      },
    ],
  },
  {
    id: "ex2",
    label: "2-метилбутанол-2",
    mol3d: MOLECULES.methyl2butan2ol,
    mol: chain(
      ["CH3", "CH2", "C", "CH3"],
      [
        { at: 2, t: "CH3", up: true },
        { at: 2, t: "OH" },
      ],
      {},
      84,
    ),
    nums: [
      [0, 4],
      [84, 3],
      [168, 2],
      [252, 1],
    ],
    chainRect: { x: -28, w: 308 },
    subRect: { x: 135, y: -83, w: 66 },
    ohRect: { x: 139, y: 41, w: 58 },
    parts: [
      ["2-метил", 2],
      ["бутан", 0],
      ["ол-2", 3],
    ],
    steps: [
      {
        title: "Выбрать самую длинную цепь",
        text: "Главная цепь содержит четыре атома углерода, значит, основа названия снова «бутан».",
      },
      {
        title: "Пронумеровать с конца ближе к –OH",
        text: "Группа –OH ближе к правому краю. Начинаем нумерацию справа — группа –OH оказывается при C2.",
      },
      {
        title: "Указать заместители",
        text: "При том же втором атоме углерода стоит метильная группа — пишем приставку 2-метил.",
      },
      {
        title: "Добавить суффикс -ол и номер C",
        text: "К основе бутан добавляем -ол и цифру 2: получаем 2-метилбутанол-2 (третичный спирт).",
      },
    ],
  },
];

const DIOL = chain(["CH2", "CH2"], [{ at: 0, t: "OH" }, { at: 1, t: "OH" }], {}, 96);
const TRIOL = chain(["CH2", "CH", "CH2"], [{ at: 0, t: "OH" }, { at: 1, t: "OH" }, { at: 2, t: "OH" }], {}, 96);

export function Naming() {
  const [exIdx, setExIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [view3D, setView3D] = useState(false);
  const ex = EXAMPLES[exIdx];

  return (
    <div className="wrap">
      <section id="naming" className="page">
        <Rise>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead
              num="04"
              title="Номенклатура ИЮПАК"
              lead="Нажимайте на шаги алгоритма, чтобы проследить, как из структурной формулы шаг за шагом собирается систематическое название спирта."
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Выбор примера">
              {EXAMPLES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={exIdx === idx}
                  onClick={() => {
                    setExIdx(idx);
                    setStep(0);
                  }}
                  className={cn(
                    "rounded-full border-2 border-ember px-4 py-1.5 text-sm font-bold transition-colors",
                    exIdx === idx ? "bg-ember text-white" : "bg-white text-ember hover:bg-cream",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </Rise>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Rise>
            <ol className="space-y-3">
              {ex.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={cn(
                    "rounded-2xl border transition-all",
                    step === i
                      ? "border-ember bg-cream/85 shadow-sm"
                      : "border-ember/15 bg-white hover:border-ember/40",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={step === i}
                    onClick={() => {
                      setStep(i);
                      setView3D(false);
                    }}
                    className="flex w-full items-center gap-3.5 px-5 py-4 text-left text-lg font-bold text-bark"
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                        step === i ? "bg-ember text-white" : "bg-sand text-coal",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1">{s.title}</span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-400 ease-settle",
                      step === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <p className={cn("overflow-hidden px-5 text-base", step !== i && "invisible")}>
                      {s.text}
                      <span className="block h-4" />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Rise>

          <Rise delay={100} className="rounded-[24px] border border-ember/15 bg-[linear-gradient(155deg,#fffbf2,#ffefcf)] p-5 sm:p-8">
            <div className="mb-3 flex justify-end">
              <div className="flex rounded-full border border-ember/25 bg-white p-1 text-xs font-bold">
                <button
                  type="button"
                  aria-pressed={!view3D}
                  onClick={() => setView3D(false)}
                  className={cn("rounded-full px-3 py-1 transition-colors", !view3D ? "bg-ember text-white" : "text-bark")}
                >
                  Схема шагов
                </button>
                <button
                  type="button"
                  aria-pressed={view3D}
                  onClick={() => setView3D(true)}
                  className={cn("rounded-full px-3 py-1 transition-colors", view3D ? "bg-ember text-white" : "text-bark")}
                >
                  3D-модель
                </button>
              </div>
            </div>

            {view3D ? (
              <div className="h-56 w-full rounded-2xl bg-[linear-gradient(25deg,#cf3d00,#f5a92f_65%,#ffc53d)] sm:h-64">
                <Molecule3D
                  molecule={ex.mol3d}
                  label={`Объёмная модель ${ex.label}`}
                  className="h-full w-full"
                  fill={0.9}
                  showLabels
                />
              </div>
            ) : (
              <svg
                viewBox="-34 -92 408 184"
                className="w-full rounded-2xl bg-white p-3 shadow-xs"
                role="img"
                aria-label={`Структурная формула ${ex.label}`}
              >
                <rect x={ex.chainRect.x} y={-23} width={ex.chainRect.w} height={46} rx={23} className="fill-sun/65" />
                <rect
                  x={ex.subRect.x}
                  y={ex.subRect.y}
                  width={ex.subRect.w}
                  height={42}
                  rx={21}
                  className={cn("fill-amber/75 transition-opacity duration-500", step >= 2 ? "opacity-100" : "opacity-0")}
                />
                <rect
                  x={ex.ohRect.x}
                  y={ex.ohRect.y}
                  width={ex.ohRect.w}
                  height={42}
                  rx={21}
                  fill="none"
                  strokeWidth={3}
                  className={cn("stroke-ember transition-opacity duration-500", step >= 3 ? "opacity-100" : "opacity-0")}
                />
                <StructBody {...ex.mol} />
                {ex.nums.map(([x, num], i) => (
                  <text
                    key={num}
                    x={exIdx === 1 && num === 2 ? x + 28 : x}
                    y={exIdx === 1 && num === 2 ? -30 : 52}
                    textAnchor="middle"
                    fontSize={22}
                    fontWeight={700}
                    className={cn("fill-ember transition-opacity duration-500", step >= 1 ? "opacity-100" : "opacity-0")}
                    style={{ transitionDelay: `${step === 1 ? (3 - i) * 140 : 0}ms` }}
                  >
                    {num}
                  </text>
                ))}
              </svg>
            )}

            <p
              className="mt-6 text-center text-[clamp(1.65rem,4.5vw,3rem)] leading-none font-bold text-bark"
              aria-label={ex.label}
            >
              {ex.parts.map(([t, at]) => (
                <span
                  key={t}
                  className={cn(
                    "transition-opacity duration-500",
                    step >= at || view3D ? "opacity-100" : "opacity-20",
                    step === at && !view3D && "text-ember",
                  )}
                >
                  {t}
                </span>
              ))}
            </p>
          </Rise>
        </div>

        <Rise className="mt-10">
          <Highlight badge="-ол" title="Многоатомные спирты: суффиксы -диол и -триол">
            <p className="text-base">
              Если групп –OH несколько, указывают положения каждой из них и добавляют множительную приставку:{" "}
              <strong className="font-bold text-coal">этандиол-1,2</strong> (этиленгликоль) и{" "}
              <strong className="font-bold text-coal">пропантриол-1,2,3</strong> (глицерин).
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-xs">
                <Struct data={DIOL} label="Этандиол-1,2" className="w-32" />
                <div>
                  <p className="text-lg font-bold text-bark">этандиол-1,2</p>
                  <p className="text-sm opacity-75">этиленгликоль</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-xs">
                <Struct data={TRIOL} label="Пропантриол-1,2,3" className="w-48" />
                <div>
                  <p className="text-lg font-bold text-bark">пропантриол-1,2,3</p>
                  <p className="text-sm opacity-75">глицерин</p>
                </div>
              </div>
            </div>
          </Highlight>
        </Rise>
      </section>
    </div>
  );
}
