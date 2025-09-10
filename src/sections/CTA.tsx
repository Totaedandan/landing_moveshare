// src/sections/CTA.tsx
import ctaImg from "../assets/images/cta-graphic.png"; // поменяй путь/имя при необходимости

export default function CTA() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        py-12 md:py-20 lg:py-24
        pb-[180px] md:pb-[360px] lg:pb-[420px]   /* резерв под картинку на разных брейкпоинтах */
        bg-[#F7FAFF]
      "
    >
      {/* большой радиальный блюр вверху */}
      <div
        aria-hidden
        className="absolute -z-20 left-1/2 top-0 h-[900px] w-[1200px] -translate-x-1/2 rounded-full blur-[220px] opacity-60"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 20%, #DDEBFF 0%, rgba(221,235,255,0) 60%)",
        }}
      />

      {/* подсветка снизу под изображением */}
      <div
        aria-hidden
        className="absolute -z-20 left-1/2 bottom-[80px] h-[900px] w-[1200px] -translate-x-1/2 rounded-full blur-[220px] opacity-60"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 60%, #CFE4FF 0%, rgba(207,228,255,0) 60%)",
        }}
      />

      {/* контент: СТА-текст и кнопка — поверх изображения */}
      <div className="relative z-20 mx-auto w-full max-w-[1180px] px-4 md:px-6 text-center">
        <h2
          className="
            font-montserrat font-extrabold tracking-[-0.01em] text-slate-900 leading-[1.2]
            text-[22px] md:text-[36px] lg:text-[40px]
          "
        >
          Stop Wasting Miles. Start Growing Revenue.
        </h2>

        <p
          className="
            mx-auto mt-2 md:mt-3 max-w-[980px]
            text-[14px] md:text-[18px] leading-[22px] md:leading-[30px] text-slate-500
          "
        >
          MoveShare vets every company to ensure you only work with trusted movers.
          Plus, built-in chat and payments keep your jobs safe and secure.
        </p>

        <a
          href="#"
          className="
            mt-4 md:mt-6 inline-flex items-center justify-center
            h-10 md:h-11 rounded-[12px]
            bg-[#5BA6FF] hover:bg-[#4C95F0] text-white
            px-4 md:px-6 text-[14px] font-semibold
            shadow-md ring-1 ring-white/20 transition-colors
          "
        >
          Get Started Free Today
        </a>
      </div>

      {/* изображение: опущено ниже, размер адаптивный */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 bottom-[-10px] md:bottom-[-10px] -translate-x-1/2 z-10"
      >
        <img
          src={ctaImg}
          alt=""
          className="
            block select-none
            w-[720px] sm:w-[420px] md:w-[630px] lg:w-[530px]
            drop-shadow-2xl
          "
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
