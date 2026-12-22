import { useState } from "react";
import { Rise, SectionHead, Streaks } from "../components/Bits";
import { chem } from "../components/Formula";
import { cn } from "../utils/cn";

const QUIZ: { q: string; a: string[]; ok: number; why: string }[] = [
  {
    q: "К какому типу относится 2-метилпропанол-2?",
    a: ["Первичный", "Вторичный", "Третичный"],
    ok: 2,
    why: "Атом углерода с группой –OH связан с тремя другими атомами углерода.",
  },
  {
    q: "Вещество C6H5–OH – это",
    a: ["ароматический спирт", "фенол", "простой эфир"],
    ok: 1,
    why: "Группа –OH связана прямо с бензольным кольцом. У ароматического спирта она стоит в боковой цепи.",
  },
  {
    q: "Как изменяется температура кипения в гомологическом ряду одноатомных спиртов с ростом молярной массы?",
    a: ["Повышается", "Понижается", "Остаётся почти постоянной"],
    ok: 0,
    why: "С удлинением цепи усиливается межмолекулярное притяжение, и молекулам труднее перейти в газ.",
  },
  {
    q: "Почему этанол кипит при 78 °C, а пропан той же молярной массы при −42 °C?",
    a: ["Молекулы этанола связаны водородными связями", "В этаноле больше атомов углерода", "Пропан легче воды"],
    ok: 0,
    why: "На разрыв водородных связей между молекулами нужна дополнительная энергия.",
  },
  {
    q: "Сколько спиртов имеют состав C4H9OH, если не считать оптические изомеры?",
    a: ["Два", "Три", "Четыре"],
    ok: 2,
    why: "Два с прямой цепью (бутанол-1 и бутанол-2) и два с разветвлённой (2-метилпропанол-1 и 2-метилпропанол-2).",
  },
  {
    q: "Что образуется из этанола с концентрированной H2SO4 выше 140 °C?",
    a: ["Диэтиловый эфир", "Этилен", "Уксусный альдегид"],
    ok: 1,
    why: "При высокой температуре идёт внутримолекулярная дегидратация. Диэтиловый эфир получается ниже 140 °C.",
  },
  {
    q: "Какое вещество даст ярко-синий раствор со свежеосаждённым Cu(OH)2?",
    a: ["Метанол", "Этанол", "Глицерин"],
    ok: 2,
    why: "Это качественная реакция на многоатомные спирты.",
  },
  {
    q: "Какой спирт при нагревании с CuO окисляется в кетон (ацетон)?",
    a: ["Пропанол-1", "Пропанол-2", "2-метилпропанол-2"],
    ok: 1,
    why: "Первичные спирты окисляются до альдегидов, вторичные (пропанол-2) — до кетонов, а третичные с CuO не окисляются.",
  },
];

export function Quiz() {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const done = n >= QUIZ.length;
  const cur = QUIZ[Math.min(n, QUIZ.length - 1)];
  const score = results.filter(Boolean).length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setResults((r) => [...r, i === cur.ok]);
  };
  const next = () => {
    setN((v) => v + 1);
    setPicked(null);
  };
  const again = () => {
    setN(0);
    setPicked(null);
    setResults([]);
  };

  return (
    <div className="wrap">
      <section id="quiz" className="page">
        <Rise>
          <SectionHead
            num="10"
            title="Проверьте себя"
            lead="Восемь вопросов по теме «Спирты». После выбора ответа сразу появляется пояснение."
          />
        </Rise>

        <Rise delay={100} className="mt-8 rounded-[24px] border border-ember/15 bg-cream/65 p-5 sm:p-8">
          {done ? (
            <div aria-live="polite" className="py-4">
              <p className="text-[clamp(3.2rem,9vw,6rem)] leading-none font-bold text-ember">
                {score} из {QUIZ.length}
              </p>
              <p className="mt-2 text-lg font-bold text-bark">
                Верно {Math.round((score / QUIZ.length) * 100)} % вопросов
              </p>
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Разбор по вопросам">
                {results.map((ok, k) => (
                  <span
                    key={k}
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-xl text-sm font-bold",
                      ok ? "bg-bark text-cream" : "border-2 border-ember bg-white text-ember",
                    )}
                    title={`Вопрос ${k + 1}: ${ok ? "верно" : "ошибка"}`}
                  >
                    {k + 1}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-lg">
                {score === QUIZ.length
                  ? "Все ответы верные, тема усвоена на отлично."
                  : score >= 6
                    ? "Хороший результат. Загляните в разделы, где встретились ошибки."
                    : "Стоит перечитать материал и попробовать ещё раз."}
              </p>
              <button
                type="button"
                onClick={again}
                className="mt-6 rounded-full bg-ember px-6 py-3 text-base font-bold text-white shadow-md transition-colors hover:bg-coal"
              >
                Пройти ещё раз
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-bold tracking-wide text-coal uppercase">
                  Вопрос {n + 1} из {QUIZ.length}
                </p>
                <div className="flex gap-1.5" aria-hidden>
                  {QUIZ.map((_, k) => {
                    const past = results[k];
                    return (
                      <span
                        key={k}
                        className={cn(
                          "h-2 w-6 rounded-full transition-colors",
                          past === true && "bg-bark",
                          past === false && "bg-ember",
                          past === undefined && (k === n ? "bg-amber" : "bg-sand"),
                        )}
                      />
                    );
                  })}
                </div>
              </div>

              <p className="mt-5 text-xl font-bold text-bark sm:text-2xl">{chem(cur.q)}</p>

              <div className="mt-5 grid gap-2.5">
                {cur.a.map((a, i) => {
                  const right = picked !== null && i === cur.ok;
                  const wrong = picked === i && i !== cur.ok;
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => pick(i)}
                      aria-disabled={picked !== null}
                      className={cn(
                        "flex justify-between gap-4 rounded-2xl border-2 px-5 py-3.5 text-left text-base font-semibold transition-all sm:text-lg",
                        picked === null && "border-bark/20 bg-white hover:border-ember hover:bg-cream",
                        picked !== null && "cursor-default",
                        right && "border-bark bg-bark text-cream shadow-sm",
                        wrong && "border-ember bg-white text-ember",
                        picked !== null && !right && !wrong && "border-bark/12 bg-white/70 opacity-75",
                      )}
                    >
                      <span>{chem(a)}</span>
                      {right && <span className="shrink-0 font-bold text-sun">верно</span>}
                      {wrong && <span className="shrink-0 font-bold">неверно</span>}
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite">
                {picked !== null && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-xs">
                    <p className="max-w-[34rem] flex-1 basis-64 text-base">{chem(cur.why)}</p>
                    <button
                      type="button"
                      onClick={next}
                      className="rounded-full bg-ember px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-coal sm:text-base"
                    >
                      {n + 1 < QUIZ.length ? "Следующий вопрос" : "Узнать результат"}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </Rise>
      </section>
    </div>
  );
}

const OUTCOMES = [
  "Спирты содержат функциональную группу –OH, которая определяет их свойства.",
  "Их классифицируют по числу групп –OH, типу атома углерода и радикалу.",
  "Для них характерны структурная, межклассовая и оптическая изомерия.",
  "Водородные связи объясняют высокие температуры кипения и растворимость в воде.",
];

export function Outro() {
  return (
    <div className="wrap pb-6">
      <section
        id="summary"
        className="outro-ground relative isolate overflow-hidden rounded-[26px] p-7 text-white shadow-[0_24px_54px_rgba(168,48,0,0.22)] sm:rounded-[32px] sm:p-12"
      >
        <Streaks className="absolute right-0 bottom-0 -z-10 w-[clamp(10rem,28vw,25rem)] opacity-75" />
        <Rise>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
            Итоги
          </p>
          <h2 className="mt-3 !border-white/30 !text-white">Выводы</h2>
        </Rise>
        <ul className="mt-8 max-w-[50rem] space-y-5">
          {OUTCOMES.map((t, i) => (
            <li key={t}>
              <Rise delay={i * 80} className="tri text-[clamp(1.15rem,2.2vw,1.6rem)] leading-snug font-medium text-white">
                {t}
              </Rise>
            </li>
          ))}
        </ul>

        <footer className="mt-14 border-t border-white/25 pt-8 text-bark">
          <p className="text-lg font-semibold text-bark/90">Спасибо за внимание!</p>
          <p className="mt-2 text-[clamp(1.8rem,4.5vw,3.4rem)] leading-[1.05] font-bold text-bark">
            Подготовил Лиясов Леонид
          </p>
        </footer>
      </section>
    </div>
  );
}
