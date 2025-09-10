// HowItWorks.tsx — мобайл 1-2-3-4, цифра «1» тоже справа; desktop оставляем как было

const cards = [
  {
    n: "1",
    title: "Post a Job",
    desc:
      "List an available moving job you can’t cover. Share details like origin, destination, truck size, and payout — in under 60 seconds.",
    // позиции цифр для DESKTOP
    numPosDesktop: "left-6 bottom-6 text-[180px]",
    span: "md:row-span-2",
  },
  {
    n: "2",
    title: "Get It Claimed",
    desc:
      "Another verified moving company accepts your job instantly. Expand your network while keeping trucks on the road.",
    numPosDesktop: "right-4 bottom-0 text-[180px]",
    span: "",
  },
  {
    n: "3",
    title: "Get Paid Securely",
    desc:
      "MoveShare’s built-in payment system ensures fast, secure payouts. No middlemen. No hidden broker fees.",
    numPosDesktop: "right-6 top-0 text-[180px]",
    span: "",
  },
  {
    n: "4",
    title: "Optimize Every Mile",
    desc:
      "Fill return routes, cut deadhead miles, and keep your fleet running at maximum efficiency.",
    numPosDesktop: "right-0 bottom-0 text-[220px]",
    span: "md:row-span-2",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-10 md:py-16">
      <div className="container px-4 md:px-6">
        <h2 className="h2 text-center">How It Works?</h2>

        {/* ===================== MOBILE (1 → 2 → 3 → 4) ===================== */}
        <div className="mt-5 grid gap-3 md:hidden">
          {cards.map((c, i) => {
            // позиции цифр для МОБАЙЛА:
            // 1 → справа-снизу (как просили), 2 → справа-снизу, 3 → справа-сверху, 4 → справа-снизу крупнее
            const numPosMobile =
              i === 0
                ? "right-2 bottom-[-6px] text-[96px]"
                : i === 1
                ? "right-2 bottom-[-6px] text-[96px]"
                : i === 2
                ? "right-2 top-0 text-[96px]"
                : "right-0 bottom-0 text-[120px]";

            return (
              <article
                key={i}
                className="relative overflow-hidden rounded-[16px] bg-[#F6FAFF] p-4 ring-1 ring-[#E7F0FF]"
              >
                {/* цифра-фон */}
                <div
                  aria-hidden
                  className={[
                    "absolute font-montserrat font-extrabold leading-none",
                    "text-sky-300/35 select-none pointer-events-none",
                    numPosMobile,
                  ].join(" ")}
                >
                  {c.n}
                </div>

                {/* контент */}
                <h3 className="relative font-roboto text-slate-900 text-[16px] md:text-[18px] md:font-semibold">
                  {c.title}
                </h3>
                <p className="relative mt-1 md:mt-2 font-roboto text-[14px] md:text-[15px] leading-[22px] md:leading-7 text-slate-600">
                  {c.desc}
                </p>
              </article>
            );
          })}
        </div>

        {/* ===================== DESKTOP/TABLET (как было) ===================== */}
        {/* auto-rows-[1fr] чтоб row-span визуально работал */}
        <div className="mt-12 hidden gap-6 md:grid md:auto-rows-[1fr] md:grid-cols-3">
          {/* порядок карточек для сетки: [1][2][4][3] */}
          {[cards[0], cards[1], cards[3], cards[2]].map((c, i) => (
            <article
              key={`d-${i}`}
              className={[
                "relative overflow-hidden rounded-2xl bg-sky-50 p-8",
                c.span,
              ].join(" ")}
            >
              <div
                aria-hidden
                className={[
                  "absolute font-montserrat font-bold leading-none",
                  "text-sky-300/35 select-none pointer-events-none",
                  c.numPosDesktop,
                ].join(" ")}
              >
                {c.n}
              </div>

              <h3 className="relative font-roboto font-medium text-slate-900 text-lg">
                {c.title}
              </h3>
              <p className="relative mt-2 font-roboto text-slate-600 leading-relaxed">
                {c.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
