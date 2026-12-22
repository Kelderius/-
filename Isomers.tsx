import { useState, type ReactNode } from "react";
import { Rise, SectionHead, TableScroll } from "../components/Bits";
import { F } from "../components/Formula";
import { Molecule3D } from "../components/Molecule3D";
import { chain, Struct, StructBody, type StructData } from "../components/Struct";
import { MOLECULES, type Molecule } from "../lib/molecule";
import { cn } from "../utils/cn";

const BUT1 = chain(["CH3", "CH2", "CH2", "CH2", "OH"], [], {}, 66);
const ISOBU = chain(["CH3", "CH", "CH2", "OH"], [{ at: 1, t: "CH3" }], {}, 66);
const PR1 = chain(["CH3", "CH2", "CH2", "OH"], [], {}, 66);
const PR2 = chain(["CH3", "CH", "CH3"], [{ at: 1, t: "OH" }], {}, 66);
const ET = chain(["CH3", "CH2", "OH"], [], {}, 66);
const DME = chain(["CH3", "O", "CH3"], [], { 1: "oh" }, 66);
const TERTBU = chain(
  ["CH3", "C", "CH3"],
  [
    { at: 1, t: "OH", up: true },
    { at: 1, t: "CH3" },
  ],
  {},
  66,
);
const BUT2 = chain(["CH3", "CH", "CH2", "CH3"], [{ at: 1, t: "OH" }], {}, 66);

const Pair = ({ a, b }: { a: [StructData, string, string?]; b: [StructData, string, string?] }) => (
  <div className="grid gap-4 sm:grid-cols-2">
    {[a, b].map(([d, name, meta]) => (
      <figure key={name} className="flex flex-col justify-between gap-2.5 rounded-2xl bg-cream/70 p-4">
        <Struct data={d} label={name} />
        <figcaption className="text-sm font-bold text-bark">
          {name}
          {meta && <span className="block text-xs font-medium opacity-75">{meta}</span>}
        </figcaption>
      </figure>
    ))}
  </div>
);

function Mirror() {
  const half = (s: 1 | -1): StructData => ({
    nodes: [
      { t: "C*", x: s * 105, y: 0 },
      { t: "OH", x: s * 105, y: -66, mark: "oh" },
      { t: "C2H5", x: s * 180, y: 34 },
      { t: "CH3", x: s * 60, y: 62 },
      { t: "H", x: s * 45, y: 6 },
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3, "wedge"],
      [0, 4, "dash"],
    ],
  });
  return (
    <figure className="rounded-2xl bg-cream/70 p-4">
      <svg viewBox="-222 -90 444 176" className="mx-auto w-full max-w-[27rem]" role="img" aria-label="Два зеркальных изомера бутанола-2">
        <line x1={0} y1={-86} x2={0} y2={82} stroke="currentColor" strokeWidth={2} strokeDasharray="7 7" />
        <g className="sway">
          <StructBody {...half(-1)} />
        </g>
        <g className="sway">
          <StructBody {...half(1)} />
        </g>
      </svg>
      <figcaption className="mt-2 text-center text-sm font-bold text-bark">Бутанол-2 и его зеркальное отражение</figcaption>
    </figure>
  );
}

const KINDS: { num: string; title: string; from: string; text: ReactNode; art: ReactNode }[] = [
  {
    num: "1",
    title: "Углеродного скелета",
    from: "начиная с C4",
    text: "Группа –OH остаётся у крайнего атома углерода, а сам углеродный скелет разветвляется.",
    art: <Pair a={[BUT1, "бутанол-1", "прямая цепь"]} b={[ISOBU, "2-метилпропанол-1", "разветвлённая цепь"]} />,
  },
  {
    num: "2",
    title: "Положения группы –OH",
    from: "начиная с C3",
    text: "Скелет тот же, но гидроксильная группа переходит от края в середину цепи.",
    art: <Pair a={[PR1, "пропанол-1", "первичный · 97 °C"]} b={[PR2, "пропанол-2", "вторичный · 82 °C"]} />,
  },
  {
    num: "3",
    title: "Межклассовая (с простыми эфирами)",
    from: "начиная с C2",
    text: (
      <>
        Одинаковая формула <F>C2H6O</F>, но разный класс соединений: этанол реагирует с натрием и кипит при +78 °C, а
        диметиловый эфир с натрием не реагирует и кипит уже при −24 °C.
      </>
    ),
    art: <Pair a={[ET, "этанол", "t кип. +78 °C · жидкость"]} b={[DME, "диметиловый эфир", "t кип. −24 °C · газ"]} />,
  },
  {
    num: "4",
    title: "Оптическая",
    from: "начиная с C4",
    text: "У бутанола-2 есть асимметрический атом C* с четырьмя разными заместителями. Два зеркальных изомера несовместимы в пространстве, как левая и правая рука.",
    art: <Mirror />,
  },
];

const FOUR: {
  m: Molecule;
  s: StructData;
  name: string;
  type: string;
  f: string;
  t: string;
  mp: string;
  note: string;
}[] = [
  {
    m: MOLECULES.butan1ol,
    s: BUT1,
    name: "бутанол-1",
    type: "первичный",
    f: "CH3–CH2–CH2–CH2–OH",
    t: "118",
    mp: "−90 °C",
    note: "Прямая цепь, группа –OH на её конце. Молекулы сближаются плотнее всего, поэтому температура кипения самая высокая.",
  },
  {
    m: MOLECULES.butan2ol,
    s: BUT2,
    name: "бутанол-2",
    type: "вторичный",
    f: "CH3–CH2–CH(OH)–CH3",
    t: "99",
    mp: "−115 °C",
    note: "Группа –OH при втором атоме углерода. Этот атом асимметрический, поэтому у вещества есть два оптических изомера.",
  },
  {
    m: MOLECULES.isobutanol,
    s: ISOBU,
    name: "2-метилпропанол-1",
    type: "первичный",
    f: "(CH3)2CH–CH2–OH",
    t: "108",
    mp: "−108 °C",
    note: "Цепь разветвлена, но группа –OH осталась на конце. Тривиальное название – изобутиловый спирт.",
  },
  {
    m: MOLECULES.tertbutanol,
    s: TERTBU,
    name: "2-метилпропанол-2",
    type: "третичный",
    f: "(CH3)3C–OH",
    t: "82",
    mp: "+25 °C",
    note: "Три метильные группы экранируют гидроксил. Плавится примерно при +25 °C, поэтому в прохладной комнате это белые кристаллы.",
  },
];

export function Isomers() {
  const [i, setI] = useState(0);
  const [labels, setLabels] = useState(false);
  const cur = FOUR[i];

  return (
    <div className="wrap">
      <section id="isomers" className="page">
        <Rise>
          <SectionHead
            num="05"
            title="Изомерия"
            lead="Изомеры имеют одинаковый качественный и количественный состав, но разное строение и свойства. Для спиртов характерны четыре вида изомерии."
          />
        </Rise>

        <div className="mt-8 space-y-5">
          {KINDS.map((k) => (
            <Rise key={k.title} className="method-card grid items-center gap-6 lg:grid-cols-[1fr_1.3fr]">
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="tech-icon">{k.num}</span>
                  <div>
                    <h4 className="text-xl font-bold text-bark">{k.title}</h4>
                    <p className="text-sm font-bold text-ember">
                      <F>{k.from}</F>
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-base">{k.text}</p>
              </div>
              <div>{k.art}</div>
            </Rise>
          ))}
        </div>

        <Rise className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="!m-0">
              3D-студия: все спирты состава <F>C4H9OH</F>
            </h3>
            <button
              type="button"
              aria-pressed={labels}
              onClick={() => setLabels((v) => !v)}
              className={cn(
                "rounded-full border-2 border-ember px-4 py-1.5 text-xs font-bold transition-colors",
                labels ? "bg-ember text-white" : "text-ember hover:bg-cream",
              )}
            >
              {labels ? "Скрыть атомы C·O·H" : "Подписать атомы C·O·H"}
            </button>
          </div>

          <div className="mt-5 grid overflow-hidden rounded-[24px] shadow-lg lg:grid-cols-[1.35fr_1fr]">
            <div className="relative min-w-0 bg-[linear-gradient(24deg,#cf3d00,#e57012_48%,#ffc53d)]">
              <Molecule3D
                molecule={cur.m}
                label={`Объёмная модель: ${cur.name}. Вращается мышью, пальцем или стрелками`}
                className="h-[19rem] w-full sm:h-[24rem] lg:h-full lg:min-h-[29rem]"
                fill={0.9}
                showLabels={labels}
              />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl bg-white/94 px-3.5 py-2 text-bark shadow-md">
                <Struct data={cur.s} label={`Схема: ${cur.name}`} className="max-h-20 w-auto max-w-[13rem]" />
              </div>
            </div>

            <div className="min-w-0 bg-bark p-6 text-cream sm:p-8">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1" role="group" aria-label="Выбор изомера">
                {FOUR.map((x, k) => (
                  <button
                    key={x.name}
                    type="button"
                    aria-pressed={k === i}
                    onClick={() => setI(k)}
                    className={cn(
                      "rounded-xl px-4 py-2.5 text-left text-base font-semibold transition-colors",
                      k === i ? "bg-sun text-bark shadow-sm" : "bg-white/8 text-cream hover:bg-white/16",
                    )}
                  >
                    {x.name}
                  </button>
                ))}
              </div>
              <div className="mt-6 border-t border-white/15 pt-5" aria-live="polite">
                <p className="text-xl font-bold text-white sm:text-2xl">
                  <F>{cur.f}</F>
                </p>
                <p className="mt-1.5 text-sm font-bold text-sun">
                  {cur.type} · t кип. {cur.t} °C · t пл. {cur.mp}
                </p>
                <p className="mt-3 text-base text-cream/90">{cur.note}</p>
              </div>
            </div>
          </div>
        </Rise>

        <Rise className="mt-8">
          <TableScroll label="Сравнение изомеров C4H9OH">
            <table className="data min-w-[46rem]">
              <thead>
                <tr>
                  <th scope="col">Изомер (нажмите для просмотра 3D)</th>
                  <th scope="col">Формула</th>
                  <th scope="col">Тип</th>
                  <th scope="col">t пл.</th>
                  <th scope="col">t кип., °C</th>
                </tr>
              </thead>
              <tbody>
                {FOUR.map((x, k) => (
                  <tr
                    key={x.name}
                    onClick={() => setI(k)}
                    className={cn("cursor-pointer transition-colors", k === i && "bg-cream")}
                  >
                    <th scope="row">{x.name}</th>
                    <td>
                      <F>{x.f}</F>
                    </td>
                    <td>{x.type}</td>
                    <td>{x.mp}</td>
                    <td className="font-bold text-ember">{x.t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
        </Rise>
      </section>
    </div>
  );
}
