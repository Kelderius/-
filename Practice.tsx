import { Highlight, Rise, SectionHead, TableScroll } from "../components/Bits";
import { Equation, F } from "../components/Formula";
import ethanol from "../assets/ethanol.webp";
import methanol from "../assets/methanol.webp";
import glycol from "../assets/glycol.webp";
import glycerin from "../assets/glycerin.webp";
import fermentation from "../assets/fermentation.webp";

const WAYS: { num: string; name: string; tag: string; eq: string; over?: string; text: string }[] = [
  {
    num: "01",
    name: "Гидратация алкенов",
    tag: "Промышленность · нефтехимия",
    eq: "CH2=CH2 + H2O -> C2H5OH",
    over: "H⁺, t",
    text: "Главный промышленный способ получения технического этанола. Этилен и водяной пар пропускают над катализатором с фосфорной кислотой примерно при 300 °C.",
  },
  {
    num: "02",
    name: "Гидролиз галогеналканов",
    tag: "Лабораторный способ",
    eq: "C2H5Br + NaOH -> C2H5OH + NaBr",
    over: "водн.",
    text: "Щёлочь берут именно в водном растворе: в спиртовом растворе вместо замещения пойдёт отщепление и получится алкен.",
  },
  {
    num: "03",
    name: "Брожение глюкозы",
    tag: "Биотехнология · пищевой спирт",
    eq: "C6H12O6 -> 2C2H5OH + 2CO2^",
    over: "дрожжи",
    text: "Самый древний способ. Дрожжи работают в тепле без доступа воздуха. Когда концентрация спирта достигает ~15 %, они погибают.",
  },
  {
    num: "04",
    name: "Синтез метанола",
    tag: "Каталитический синтез",
    eq: "CO + 2H2 <-> CH3OH",
    over: "кат., t, p",
    text: "Метанол получают из синтез-газа (CO + H₂) на медно-цинковом катализаторе при 200–300 °C и высоком давлении.",
  },
];

export function Making() {
  return (
    <div className="wrap">
      <section id="making" className="page">
        <Rise>
          <SectionHead
            num="08"
            title="Получение и применение"
            lead="Основные промышленные и лабораторные способы синтеза спиртов, а также сферы применения важнейших представителей."
          />
        </Rise>

        <h3>Способы получения спиртов</h3>
        <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1.45fr_0.9fr]">
          <div className="space-y-4">
            {WAYS.map((w) => (
              <Rise key={w.name} className="method-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="tech-icon">{w.num}</span>
                    <h4 className="text-lg font-bold text-bark sm:text-xl">{w.name}</h4>
                  </div>
                  <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-coal">{w.tag}</span>
                </div>
                <Equation over={w.over} className="mt-4 text-[clamp(1.2rem,2.2vw,1.6rem)] leading-tight font-bold text-ember">
                  {w.eq}
                </Equation>
                <p className="mt-2.5 text-base">{w.text}</p>
              </Rise>
            ))}
          </div>

          <Rise className="self-start lg:sticky lg:top-24">
            <figure className="overflow-hidden rounded-[22px] shadow-md">
              <img
                src={fermentation}
                alt="Стеклянная бутыль с бродящей золотистой жидкостью и гидрозатвором"
                width={960}
                height={1200}
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="bg-bark p-4 text-sm font-medium text-cream">
                Брожение под гидрозатвором: углекислый газ выходит наружу, а воздух внутрь не попадает.
              </figcaption>
            </figure>
          </Rise>
        </div>

        <h3 className="mt-12">Где применяют спирты</h3>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {[
            {
              img: ethanol,
              alt: "Флакон с прозрачным антисептиком и ватные диски",
              name: "Этанол",
              formula: "C2H5OH · одноатомный",
              text: "Медицина (антисептик, лучший эффект при 70 % концентрации), растворитель в парфюмерии и химической промышленности, биотопливо.",
            },
            {
              img: methanol,
              alt: "Склянка с прозрачной жидкостью и коническая колба",
              name: "Метанол",
              formula: "CH3OH · одноатомный",
              text: "Технический растворитель, производство формальдегида (смолы, пластмассы), топливо для топливных элементов и гоночных двигателей.",
            },
            {
              img: glycol,
              alt: "Оранжевый антифриз льётся через воронку в бачок автомобиля",
              name: "Этиленгликоль",
              formula: "HOCH2–CH2OH · двухатомный",
              text: "Основа автомобильных антифризов (водный раствор не замерзает даже при −40 °C) и сырьё для производства полиэфирного волокна лавсана.",
            },
            {
              img: glycerin,
              alt: "Глицерин капает из пипетки в баночку крема, рядом прозрачное мыло",
              name: "Глицерин",
              formula: "C3H5(OH)3 · трёхатомный",
              text: "Косметика и фармацевтика (удерживает влагу в кремах и мазях), производство нитроглицерина (взрывчатка и сосудорасширяющее лекарство).",
            },
          ].map((u) => (
            <Rise key={u.name} className="group overflow-hidden rounded-[22px] border border-ember/15 bg-cream/45 shadow-sm">
              <div className="h-56 overflow-hidden sm:h-64">
                <img
                  src={u.img}
                  alt={u.alt}
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-700 ease-settle group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-ember shadow-xs">
                  <F>{u.formula}</F>
                </p>
                <p className="mt-2.5 text-2xl font-bold text-bark">{u.name}</p>
                <p className="mt-1.5 text-base">{u.text}</p>
              </div>
            </Rise>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Body() {
  return (
    <div className="wrap">
      <section id="body" className="page">
        <Rise>
          <SectionHead
            num="09"
            title="Влияние на организм"
            lead="Метанол по виду и запаху практически неотличим от этанола. Поэтому любые технические спирты и жидкости неизвестного происхождения смертельно опасны."
          />
        </Rise>

        <Rise className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="grid-item">
            <p className="text-xs font-bold tracking-wider uppercase text-cream/85">Смертельный яд</p>
            <p className="mt-1 text-2xl font-bold">Метанол</p>
            <p className="mt-1.5 text-sm text-cream/95">Малые дозы приводят к необратимой слепоте и гибели.</p>
          </div>
          <div className="grid-item">
            <p className="text-xs font-bold tracking-wider uppercase text-cream/85">Поражает почки</p>
            <p className="mt-1 text-2xl font-bold">Этиленгликоль</p>
            <p className="mt-1.5 text-sm text-cream/95">Оксалаты кальция закупоривают почки и вызывают отказ.</p>
          </div>
          <div className="grid-item">
            <p className="text-xs font-bold tracking-wider uppercase text-cream/85">Нейротоксин</p>
            <p className="mt-1 text-2xl font-bold">Этанол</p>
            <p className="mt-1.5 text-sm text-cream/95">Поражает печень, мозг, сердце и вызывает зависимость.</p>
          </div>
        </Rise>

        <Rise className="mt-8">
          <TableScroll label="Действие спиртов на организм">
            <table className="data min-w-[48rem]">
              <thead>
                <tr>
                  <th scope="col">Спирт</th>
                  <th scope="col">Во что превращается в организме</th>
                  <th scope="col">Органы-мишени</th>
                  <th scope="col">Последствия</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="text-lg text-ember">Метанол</th>
                  <td>формальдегид и муравьиная кислота</td>
                  <td>зрительный нерв, мозг</td>
                  <td>Сильный яд: даже малые количества вызывают слепоту и смерть.</td>
                </tr>
                <tr>
                  <th scope="row" className="text-lg text-ember">Этиленгликоль</th>
                  <td>гликолевая и щавелевая кислоты</td>
                  <td>почки, нервная система</td>
                  <td>Токсичен: кристаллы солей щавелевой кислоты поражают почки.</td>
                </tr>
                <tr>
                  <th scope="row" className="text-lg text-ember">Этанол</th>
                  <td>уксусный альдегид, затем уксусная кислота</td>
                  <td>печень, мозг, сердце</td>
                  <td>Вызывает зависимость, цирроз печени и сердечно-сосудистые болезни.</td>
                </tr>
              </tbody>
            </table>
          </TableScroll>
        </Rise>

        <Rise className="mt-6 grid gap-6 lg:grid-cols-2">
          <Highlight badge="112" title="Первая помощь при подозрении на отравление" className="!my-0">
            <p className="text-base font-semibold text-bark">
              Немедленно вызывайте скорую помощь: 103 или 112. Счёт идёт на часы, а тяжёлые симптомы при отравлении
              метанолом или этиленгликолем могут проявиться не сразу.
            </p>
          </Highlight>
          <Highlight badge="Bio" title="Факт из биохимии: конкуренция за фермент" className="!my-0">
            <p className="text-base">
              Метанол и этиленгликоль окисляются тем же ферментом печени, что и этанол. Поэтому в стационаре в качестве
              антидота применяют этанол или фомепизол — они блокируют фермент и останавливают образование ядовитых
              кислот.
            </p>
          </Highlight>
        </Rise>
      </section>
    </div>
  );
}
