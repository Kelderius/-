import { useState } from "react";
import { Highlight, Rise, SectionHead, TableScroll } from "../components/Bits";
import { F } from "../components/Formula";
import { Molecule3D } from "../components/Molecule3D";
import { chain, Struct, type StructData } from "../components/Struct";
import { MOLECULES, type Molecule } from "../lib/molecule";
import { cn } from "../utils/cn";

const BY_COUNT: {
  type: string;
  ex: string;
  f: string;
  k: string;
  t: string;
  look: string;
  cu: string;
  where: string;
  mol: Molecule;
}[] = [
  {
    type: "Одноатомные",
    ex: "этанол",
    f: "C2H5OH",
    k: "1",
    t: "78",
    look: "подвижная жидкость",
    cu: "не реагирует",
    where: "медицина, растворители",
    mol: MOLECULES.ethanol,
  },
  {
    type: "Двухатомные",
    ex: "этиленгликоль",
    f: "HO–CH2–CH2–OH",
    k: "2",
    t: "197",
    look: "вязкая сладковатая",
    cu: "ярко-синий раствор",
    where: "антифризы, лавсан",
    mol: MOLECULES.glycol,
  },
  {
    type: "Трёхатомные",
    ex: "глицерин",
    f: "HOCH2–CH(OH)–CH2OH",
    k: "3",
    t: "290",
    look: "густая сладкая",
    cu: "ярко-синий раствор",
    where: "косметика, лекарства",
    mol: MOLECULES.glycerin,
  },
];

const METHANOL_STRUCT = chain(["CH3", "OH"], [], { 0: "carrier" }, 84);
const ETHANOL_STRUCT = chain(["CH3", "CH2", "OH"], [], { 0: "neighbour", 1: "carrier" }, 84);

const BY_CARBON: { deg: string; name: string; rule: string; ex: string; d: StructData }[] = [
  {
    deg: "1°",
    name: "Первичные",
    rule: "Атом C с группой –OH связан с одним атомом углерода (сюда же относят метанол).",
    ex: "этанол",
    d: ETHANOL_STRUCT,
  },
  {
    deg: "2°",
    name: "Вторичные",
    rule: "Атом C с группой –OH связан с двумя атомами углерода: группа стоит внутри цепи.",
    ex: "пропанол-2",
    d: chain(["CH3", "CH", "CH3"], [{ at: 1, t: "OH", up: true }], { 0: "neighbour", 1: "carrier", 2: "neighbour" }, 84),
  },
  {
    deg: "3°",
    name: "Третичные",
    rule: "Атом C с группой –OH связан с тремя атомами углерода, водорода при нём нет.",
    ex: "2-метилпропанол-2",
    d: chain(
      ["CH3", "C", "CH3"],
      [
        { at: 1, t: "OH", up: true },
        { at: 1, t: "CH3", mark: "neighbour" },
      ],
      { 0: "neighbour", 1: "carrier", 2: "neighbour" },
      84,
    ),
  },
];

const ALLYL: StructData = {
  nodes: [
    { t: "CH2", x: 0, y: 0 },
    { t: "CH", x: 78, y: 0 },
    { t: "CH2", x: 156, y: 0 },
    { t: "OH", x: 230, y: 0, mark: "oh" },
  ],
  bonds: [
    [0, 1, "double"],
    [1, 2],
    [2, 3],
  ],
};
const BENZYL: StructData = {
  nodes: [
    { t: "ring", x: 0, y: 0 },
    { t: "CH2", x: 82, y: 0 },
    { t: "OH", x: 156, y: 0, mark: "oh" },
  ],
  bonds: [
    [0, 1],
    [1, 2],
  ],
};
const PHENOL: StructData = {
  nodes: [
    { t: "ring", x: 0, y: 0 },
    { t: "OH", x: 76, y: 0, mark: "oh" },
  ],
  bonds: [[0, 1]],
};

const BY_RADICAL = [
  { icon: "C–C", name: "Предельные", ex: "этанол", note: "Все связи между атомами углерода в радикале одинарные.", d: chain(["CH3", "CH2", "OH"]) },
  {
    icon: "C=C",
    name: "Непредельные",
    ex: "аллиловый спирт",
    note: "В радикале есть кратная связь. Такие спирты обесцвечивают бромную воду.",
    d: ALLYL,
  },
  {
    icon: "Ar",
    name: "Ароматические",
    ex: "бензиловый спирт",
    note: "В молекуле есть бензольное кольцо, но группа –OH стоит в боковой цепи.",
    d: BENZYL,
  },
];

export function Classes() {
  const [showMethanol, setShowMethanol] = useState(false);
  const [atomIdx, setAtomIdx] = useState(0);
  const curAtom = BY_COUNT[atomIdx];

  return (
    <div className="wrap">
      <section id="classes" className="page">
        <Rise>
          <SectionHead
            num="02"
            title="Классификация спиртов"
            lead="Один и тот же спирт классифицируют сразу по трём признакам: числу групп –OH, типу атома углерода и строению углеводородного радикала. Этанол, например, одноатомный, первичный и предельный."
          />
        </Rise>

        <Rise className="mt-8">
          <h3>1. По числу гидроксильных групп (–OH)</h3>
          <div className="mt-5 grid items-stretch gap-6 lg:grid-cols-[1.75fr_1fr]">
            <TableScroll label="Классификация по числу групп OH" className="min-w-0">
              <table className="data min-w-[29rem] [&_th]:!px-3 [&_td]:!px-3">
                <thead>
                  <tr>
                    <th scope="col">Тип</th>
                    <th scope="col">Пример</th>
                    <th scope="col">Формула</th>
                    <th scope="col" className="whitespace-nowrap">–OH</th>
                    <th scope="col" className="whitespace-nowrap">t кип.</th>
                  </tr>
                </thead>
                <tbody>
                  {BY_COUNT.map((row, idx) => (
                    <tr
                      key={row.type}
                      onClick={() => setAtomIdx(idx)}
                      className={cn("cursor-pointer transition-colors", idx === atomIdx && "bg-cream")}
                    >
                      <th scope="row">{row.type}</th>
                      <td className="font-medium">{row.ex}</td>
                      <td className="font-semibold text-coal">
                        <F>{row.f}</F>
                      </td>
                      <td>{row.k}</td>
                      <td className="font-bold whitespace-nowrap text-ember">{row.t} °C</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableScroll>

            <div className="flex min-w-0 flex-col justify-between rounded-[22px] bg-[linear-gradient(150deg,#cf3d00,#e0690f_55%,#ffc53d)] p-5 text-white shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-cream/85">3D-сравнение</p>
                  <p className="text-lg font-bold text-white">
                    {curAtom.ex} ({curAtom.k} –OH)
                  </p>
                </div>
                <div className="flex gap-1">
                  {BY_COUNT.map((c, idx) => (
                    <button
                      key={c.type}
                      type="button"
                      aria-pressed={idx === atomIdx}
                      onClick={() => setAtomIdx(idx)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                        idx === atomIdx ? "bg-white text-coal" : "bg-black/20 text-white hover:bg-black/30",
                      )}
                    >
                      {c.k} –OH
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-44 w-full sm:h-48">
                <Molecule3D
                  molecule={curAtom.mol}
                  label={`3D-модель: ${curAtom.ex}`}
                  className="h-full w-full"
                  fill={0.94}
                  showLabels
                />
              </div>
              <p className="text-xs leading-relaxed font-medium text-cream">
                Вид: {curAtom.look} · с Cu(OH)₂: <strong>{curAtom.cu}</strong> · {curAtom.where}
              </p>
            </div>
          </div>
          <p className="mt-4 text-base">
            Чем больше групп –OH в молекуле, тем прочнее сеть водородных связей — поэтому температура кипения и вязкость
            резко растут.
          </p>
        </Rise>

        <div className="mt-12">
          <Rise>
            <h3>2. По типу атома углерода с группой –OH</h3>
            <p className="max-w-[48rem]">
              Учитывается, со сколькими атомами углерода связан атом C, несущий группу –OH. На схемах он выделен
              заливкой, а соседние атомы C обведены пунктиром.
            </p>
          </Rise>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {BY_CARBON.map((c, i) => {
              const isFirst = i === 0;
              const struct = isFirst && showMethanol ? METHANOL_STRUCT : c.d;
              const exampleName = isFirst && showMethanol ? "метанол (0 соседей)" : c.ex;
              return (
                <Rise key={c.name} delay={i * 90} className="method-card flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span className="tech-icon">{c.deg}</span>
                      <h4 className="text-xl font-bold text-bark">{c.name}</h4>
                    </div>
                    <div className="my-5 flex min-h-[8.5rem] items-center justify-center rounded-2xl bg-cream/70 p-4">
                      <Struct data={struct} label={`Структурная формула: ${exampleName}`} />
                    </div>
                    <p className="text-base">{c.rule}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ember/12 pt-3">
                    <p className="text-sm font-bold text-coal">Пример: {exampleName}</p>
                    {isFirst && (
                      <button
                        type="button"
                        onClick={() => setShowMethanol((v) => !v)}
                        className={cn(
                          "rounded-full border border-ember px-3 py-1 text-xs font-bold transition-colors",
                          showMethanol ? "bg-ember text-white" : "text-ember hover:bg-sand",
                        )}
                      >
                        {showMethanol ? "Этанол" : "Метанол"}
                      </button>
                    )}
                  </div>
                </Rise>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
          <Rise>
            <h3>3. По углеводородному радикалу</h3>
            <div className="mt-5 space-y-4">
              {BY_RADICAL.map((r) => (
                <div key={r.name} className="method-card grid items-center gap-5 sm:grid-cols-[15rem_1fr]">
                  <div className="flex items-center justify-center rounded-xl bg-cream/65 p-3">
                    <Struct data={r.d} label={`Структурная формула: ${r.ex}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-lg bg-sand px-2.5 py-0.5 text-xs font-bold text-coal">{r.icon}</span>
                      <p className="text-lg font-bold text-bark">
                        {r.name}: <span className="text-ember">{r.ex}</span>
                      </p>
                    </div>
                    <p className="mt-1.5 text-base">{r.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </Rise>

          <Rise delay={100} className="lg:pt-10">
            <Highlight badge="!" title="Важно: не путайте с фенолами!">
              <p className="text-base">
                Если группа –OH связана непосредственно с бензольным кольцом, это уже не спирт, а{" "}
                <strong className="font-bold text-ember">фенол</strong>. У ароматических спиртов –OH стоит в боковой
                цепи.
              </p>
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-3.5 shadow-xs">
                  <Struct data={BENZYL} label="Бензиловый спирт" className="w-[10.5rem]" />
                  <div className="text-right">
                    <p className="font-bold text-bark">Бензиловый спирт</p>
                    <p className="text-xs opacity-75">не реагирует с NaOH</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-3.5 shadow-xs">
                  <Struct data={PHENOL} label="Фенол" className="w-[6.8rem]" />
                  <div className="text-right">
                    <p className="font-bold text-ember">Фенол</p>
                    <p className="text-xs opacity-75">реагирует с NaOH</p>
                  </div>
                </div>
              </div>
            </Highlight>
          </Rise>
        </div>
      </section>
    </div>
  );
}
