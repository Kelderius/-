import { useState } from "react";
import { Highlight, Rise, SectionHead, TableScroll } from "../components/Bits";
import { Equation, F } from "../components/Formula";
import burner from "../assets/burner.webp";
import { cn } from "../utils/cn";

interface Reaction {
  name: string;
  eq: string;
  over?: string;
  text: string;
}

const GROUPS: { badge: string; title: string; intro: string; cut: "OH" | "CO"; items: Reaction[] }[] = [
  {
    badge: "O–H",
    title: "Рвётся связь O–H",
    intro: "Спирт отдаёт протон водорода гидроксильной группы и проявляет слабые кислотные свойства (слабее воды).",
    cut: "OH",
    items: [
      {
        name: "С активными металлами",
        eq: "2C2H5OH + 2Na -> 2C2H5ONa + H2^",
        text: "Натрий растворяется, выделяется газообразный водород, образуется алкоголят (этилат натрия). Водой этилат полностью гидролизуется обратно.",
      },
      {
        name: "Этерификация (образование сложных эфиров)",
        eq: "CH3COOH + C2H5OH <-> CH3COOC2H5 + H2O",
        over: "H⁺",
        text: "Взаимодействие с карбоновыми кислотами даёт сложный эфир с фруктовым ароматом (этилацетат) и воду. Реакция обратимая.",
      },
    ],
  },
  {
    badge: "C–O",
    title: "Рвётся связь C–O",
    intro: "Уходит вся группа –OH. Кислая среда облегчает отщепление, превращая гидроксил в нейтральную молекулу воды.",
    cut: "CO",
    items: [
      {
        name: "С галогеноводородами",
        eq: "C2H5OH + HBr -> C2H5Br + H2O",
        text: "Происходит нуклеофильное замещение группы –OH на галоген с образованием бромэтана. Третичные спирты реагируют быстрее первичных.",
      },
      {
        name: "Внутримолекулярная дегидратация",
        eq: "C2H5OH -> CH2=CH2 + H2O",
        over: "H2SO4 конц., >140 °C",
        text: "Отщепление воды от одной молекулы спирта даёт алкен (этилен). При несимметричных спиртах действует правило Зайцева.",
      },
      {
        name: "Межмолекулярная дегидратация",
        eq: "2C2H5OH -> C2H5–O–C2H5 + H2O",
        over: "H2SO4 конц., <140 °C",
        text: "При более низкой температуре вода отщепляется от двух молекул спирта, образуется простой эфир (диэтиловый эфир).",
      },
    ],
  },
];

function BondDiagram({ cut }: { cut: "OH" | "CO" }) {
  const y = 40;
  const pts = { R: 34, C: 124, O: 214, H: 304 };
  const moved = cut === "OH" ? ["H"] : ["O", "H"];
  const seg = (a: keyof typeof pts, b: keyof typeof pts) => {
    const isCut = a + b === cut;
    const line = (
      <line
        x1={pts[a] + 22}
        x2={pts[b] - 22}
        y1={y}
        y2={y}
        stroke={isCut ? "#ffc53d" : "#fff"}
        strokeWidth={isCut ? 5 : 4}
        strokeDasharray={isCut ? "7 7" : undefined}
      />
    );
    return moved.includes(a) ? <g className="snap-gap">{line}</g> : line;
  };
  return (
    <div className="mt-4 rounded-2xl bg-[linear-gradient(135deg,#a83000,#cf3d00)] p-4">
      <svg viewBox="0 0 360 80" className="w-full max-w-[20rem]" role="img" aria-label={cut === "OH" ? "Разрыв связи кислород–водород" : "Разрыв связи углерод–кислород"}>
        {seg("R", "C")}
        {seg("C", "O")}
        {seg("O", "H")}
        {(Object.keys(pts) as (keyof typeof pts)[]).map((k) => (
          <g key={k} className={moved.includes(k) ? "snap-gap" : undefined}>
            <text x={pts[k]} y={y + 13} textAnchor="middle" fontSize={36} fontWeight={700} fill={moved.includes(k) ? "#ffc53d" : "#fff"}>
              {k}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function DehydrationToggle() {
  const [hot, setHot] = useState(true);
  return (
    <div className="mt-5 rounded-2xl border border-ember/20 bg-cream/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-coal uppercase">Зависимость продукта от температуры (H₂SO₄ конц.)</p>
        <div className="flex gap-1.5" role="group" aria-label="Температура дегидратации">
          <button
            type="button"
            aria-pressed={!hot}
            onClick={() => setHot(false)}
            className={cn(
              "rounded-full border-2 border-ember px-3.5 py-1 text-xs font-bold transition-colors",
              !hot ? "bg-ember text-white" : "bg-white text-ember hover:bg-sand/60",
            )}
          >
            &lt; 140 °C
          </button>
          <button
            type="button"
            aria-pressed={hot}
            onClick={() => setHot(true)}
            className={cn(
              "rounded-full border-2 border-ember px-3.5 py-1 text-xs font-bold transition-colors",
              hot ? "bg-ember text-white" : "bg-white text-ember hover:bg-sand/60",
            )}
          >
            &gt; 140 °C
          </button>
        </div>
      </div>
      <div className="mt-4" aria-live="polite">
        <Equation over={hot ? "H2SO4 конц., >140 °C" : "H2SO4 конц., <140 °C"} className="text-xl font-bold text-ember">
          {hot ? "C2H5OH -> CH2=CH2 + H2O" : "2C2H5OH -> C2H5–O–C2H5 + H2O"}
        </Equation>
        <p className="mt-2 text-sm">
          {hot
            ? "Выше 140 °C идёт внутримолекулярная дегидратация — выделяется газообразный этилен."
            : "Ниже 140 °C идёт межмолекулярная дегидратация — образуется диэтиловый эфир."}
        </p>
      </div>
    </div>
  );
}

function ReactionCard({ r }: { r: Reaction }) {
  return (
    <div className="rounded-2xl border border-ember/12 bg-white p-5 shadow-xs">
      <h4 className="text-lg font-bold text-bark">{r.name}</h4>
      <Equation over={r.over} className="mt-3 text-[clamp(1.2rem,2.1vw,1.55rem)] leading-tight font-bold text-ember">
        {r.eq}
      </Equation>
      <p className="mt-3 text-base">{r.text}</p>
    </div>
  );
}

type Test = "none" | "glycerin" | "ethanol";

function CopperTest() {
  const [state, setState] = useState<Test>("none");
  const [dropKey, setDropKey] = useState(0);
  const deep = state === "glycerin";

  const choose = (next: Test) => {
    setState(next);
    if (next !== "none") setDropKey((k) => k + 1);
  };

  return (
    <Highlight badge="Cu" title="Качественная реакция на многоатомные спирты">
      <div className="mt-2 grid items-center gap-8 md:grid-cols-[12.5rem_1fr]">
        <div className="rounded-2xl bg-white p-4 shadow-xs">
          <svg viewBox="0 0 200 350" className="mx-auto w-36 md:w-full" role="img" aria-label={deep ? "Пробирка с ярко-синим раствором" : "Пробирка с голубым осадком гидроксида меди"}>
            <defs>
              <clipPath id="tube">
                <path d="M58 60h84v210a42 42 0 0 1-84 0z" />
              </clipPath>
            </defs>
            <g opacity={state === "none" ? 0.35 : 1} className="transition-opacity duration-300">
              <path d="M93 2h14v28l-5 14h-4l-5-14z" fill="none" stroke="currentColor" strokeWidth={2.5} />
              <rect x={95} y={4} width={10} height={14} rx={2} className="fill-bark/25" />
            </g>
            {dropKey > 0 && state !== "none" && (
              <path key={dropKey} d="M100 46c3 6 6 10 6 13a6 6 0 0 1-12 0c0-3 3-7 6-13z" className="drip fill-amber" />
            )}
            <g clipPath="url(#tube)">
              <rect
                x={50}
                width={100}
                height={330}
                y={150}
                className="transition-all duration-1000 ease-settle"
                style={{
                  fill: deep ? "#1a3fe0" : "#d9ecf5",
                  transform: state === "none" ? "translateY(0)" : "translateY(-26px)",
                }}
              />
              <g className="transition-opacity duration-1000" style={{ opacity: deep ? 0 : 1 }}>
                <path d="M50 256q14-12 26-4t24-5 25 5 25-3v110H50z" fill="#6fb6e3" />
                <circle cx={78} cy={238} r={6} fill="#6fb6e3" />
                <circle cx={118} cy={232} r={5} fill="#6fb6e3" />
                <circle cx={104} cy={214} r={4} fill="#6fb6e3" />
              </g>
              {deep &&
                [80, 102, 122].map((x, i) => (
                  <circle key={x} cx={x} cy={235} r={4} fill="#fff" className="bubble" style={{ animationDelay: `${i * 0.7}s` }} />
                ))}
              <rect x={68} y={60} width={9} height={245} fill="#fff" opacity={0.45} />
            </g>
            <path d="M50 60h100M58 60v210a42 42 0 0 0 84 0V60" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
          </svg>
        </div>

        <div>
          <p className="text-base text-bark">
            В пробирке свежеосаждённый голубой осадок <F>Cu(OH)2</F>. Добавьте спирт и посмотрите результат реакции:
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {(
              [
                ["glycerin", "Добавить глицерин"],
                ["ethanol", "Добавить этанол"],
              ] as const
            ).map(([k, t]) => (
              <button
                key={k}
                type="button"
                aria-pressed={state === k}
                onClick={() => choose(k)}
                className={cn(
                  "rounded-full border-2 border-ember px-5 py-2.5 text-sm font-bold transition-colors sm:text-base",
                  state === k ? "bg-ember text-white" : "bg-white text-ember hover:bg-sand/60",
                )}
              >
                {t}
              </button>
            ))}
            {state !== "none" && (
              <button type="button" onClick={() => choose("none")} className="px-3 py-2 text-sm font-bold text-bark underline underline-offset-4">
                Сбросить опыт
              </button>
            )}
          </div>
          <div className="mt-5 rounded-2xl bg-white p-4 shadow-xs" aria-live="polite">
            {state === "glycerin" && (
              <>
                <p className="text-lg font-semibold text-bark">
                  Осадок растворился — образовался{" "}
                  <span className="font-bold text-cobalt">ярко-синий раствор</span> комплексного глицерата меди(II). Так
                  же реагирует этиленгликоль.
                </p>
                <p className="mt-2 text-sm font-bold text-soft">
                  <F>2HOCH2–CH(OH)–CH2OH + Cu(OH)2 → глицерат меди(II) (ярко-синий) + 2H2O</F>
                </p>
              </>
            )}
            {state === "ethanol" && (
              <p className="text-lg font-semibold text-bark">
                Ничего не изменилось: осадок остался на дне. Одноатомные спирты с <F>Cu(OH)2</F> не реагируют.
              </p>
            )}
            {state === "none" && <p className="text-base font-medium opacity-75">Выберите спирт для проведения пробы.</p>}
          </div>
        </div>
      </div>
    </Highlight>
  );
}

export function Reactions() {
  return (
    <div className="wrap">
      <section id="chemical" className="page">
        <Rise>
          <SectionHead
            num="07"
            title="Химические свойства"
            lead="Реакции спиртов удобно разделить по месту разрыва связи в функциональной группе — разрыву связи O–H, разрыву связи C–O, а также реакциям окисления и горения."
          />
        </Rise>

        <div className="mt-8 space-y-6">
          {GROUPS.map((g) => (
            <Rise key={g.title} className="method-card">
              <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.35fr]">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="tech-icon">{g.badge}</span>
                    <h4 className="text-xl font-bold text-bark">{g.title}</h4>
                  </div>
                  <p className="mt-3 text-base">{g.intro}</p>
                  <BondDiagram cut={g.cut} />
                </div>
                <div className="space-y-4">
                  {g.items.map((r) => (
                    <ReactionCard key={r.name} r={r} />
                  ))}
                  {g.cut === "CO" && <DehydrationToggle />}
                </div>
              </div>
            </Rise>
          ))}
        </div>

        <Rise className="method-card mt-6">
          <div className="grid items-center gap-6 lg:grid-cols-[1.35fr_0.9fr]">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="tech-icon">[O]</span>
                <h4 className="text-xl font-bold text-bark">Окисление и горение</h4>
              </div>
              <ReactionCard
                r={{
                  name: "Окисление оксидом меди(II) (первичный спирт)",
                  eq: "C2H5OH + CuO -> CH3CHO + Cu + H2O",
                  over: "t",
                  text: "Раскалённая чёрная медная проволока в спирте становится красной (восстанавливается медь), появляется запах уксусного альдегида.",
                }}
              />
              <ReactionCard
                r={{
                  name: "Окисление оксидом меди(II) (вторичный спирт)",
                  eq: "CH3–CH(OH)–CH3 + CuO -> CH3–CO–CH3 + Cu + H2O",
                  over: "t",
                  text: "Вторичные спирты окисляются до кетонов (пропанол-2 превращается в ацетон).",
                }}
              />
              <ReactionCard
                r={{
                  name: "Горение",
                  eq: "C2H5OH + 3O2 -> 2CO2 + 3H2O",
                  text: "Горит бледным голубоватым пламенем без копоти с выделением тепла.",
                }}
              />
            </div>
            <figure className="overflow-hidden rounded-2xl shadow-md">
              <img src={burner} alt="Горящая спиртовка со светлым пламенем" width={1200} height={800} className="h-64 w-full object-cover lg:h-[26rem]" />
              <figcaption className="bg-bark p-3.5 text-center text-sm font-medium text-cream">
                Горение этанола в лабораторной спиртовке
              </figcaption>
            </figure>
          </div>
        </Rise>

        <Rise className="mt-8">
          <h3>Продукты окисления разных спиртов</h3>
          <TableScroll label="Продукты окисления спиртов оксидом меди">
            <table className="data min-w-[40rem]">
              <thead>
                <tr>
                  <th scope="col">Тип спирта</th>
                  <th scope="col">Продукт с CuO</th>
                  <th scope="col">Пример</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Первичный</th>
                  <td className="font-bold text-ember">альдегид</td>
                  <td>
                    этанол → уксусный альдегид <F>CH3CHO</F>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Вторичный</th>
                  <td className="font-bold text-ember">кетон</td>
                  <td>
                    пропанол-2 → ацетон <F>CH3–CO–CH3</F>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Третичный</th>
                  <td>в мягких условиях не окисляется</td>
                  <td>при атоме C с группой –OH нет атома H</td>
                </tr>
              </tbody>
            </table>
          </TableScroll>
        </Rise>

        <Rise className="mt-10">
          <CopperTest />
        </Rise>
      </section>
    </div>
  );
}
