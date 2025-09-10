import growthBg from "../assets/images/growth_bg.png";

// Мелкая зернистость через векторный noise (feTurbulence) в data-URI.
// %23 — это #, экранированный для URL.
const NOISE_SVG =
  "data:image/svg+xml;utf8," +
  "<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'>" +
  "  <filter id='n' x='0' y='0' width='100%' height='100%'>" +
  "    <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/>" +
  "    <feColorMatrix type='saturate' values='0'/>" +
  "  </filter>" +
  "  <rect width='128' height='128' filter='url(%23n)'/>" +
  "</svg>";

export default function Growth() {
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
        {/* Карточка: радиус 16, тонкая рамка, адаптивная высота */}
        <div className="relative h-[220px] sm:h-[260px] md:h-[340px] lg:h-[380px] overflow-hidden rounded-[16px] ring-1 ring-[#E7F0FF]">
          {/* Тёмный оверлей для читаемости текста (чуть мягче на мобиле) */}
          <div className="absolute inset-0 bg-black/45" />

          {/* Фоновое изображение */}
          <div className="absolute inset-0 opacity-90">
            <img
              src={growthBg}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Шум: цвет #A8A8A8, на мобиле чуть слабее */}
          <div
            className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-20 md:opacity-25"
            style={{
              backgroundColor: "#A8A8A8",
              backgroundImage: `url("${NOISE_SVG}")`,
              backgroundRepeat: "repeat",
              backgroundSize: "80px 80px",
            }}
          />

          {/* Контент */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
            <h2 className="font-montserrat font-extrabold tracking-[-0.01em] leading-[1.2]
                           text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px]">
              Built for <span className="text-brand-500">Movers</span>. Designed for{" "}
              <span className="text-brand-500">Growth</span>.
            </h2>

            <p className="mx-auto mt-2 sm:mt-3 max-w-[760px]
                          text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] text-white/90">
              Unlike generic freight marketplaces, MoveShare focuses exclusively on the moving
              industry. That means tailored tools, verified partners, and features designed to keep
              your trucks moving and your margins growing.
            </p>

            <a
              href="#"
              className="mt-4 sm:mt-6 inline-flex h-10 md:h-11 items-center justify-center rounded-[12px]
                         bg-brand-500 hover:bg-brand-600 text-white
                         px-4 md:px-5 text-[14px] font-semibold shadow-sm ring-1 ring-white/20 transition-colors"
            >
              Start Free — No Setup Fees
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
