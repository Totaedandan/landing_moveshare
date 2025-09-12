import heroImg from "../assets/images/hero-dashboard.png";

export default function Hero() {
  return (
    <section id="hero" className="relative text-center bg-gradient-to-b from-sky-50 to-white pt-8 md:pt-16 pb-10 md:pb-20">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          {/* Заголовок: на мобиле ~22px, MoveShare на новой строке */}
          <h1 className="font-montserrat font-extrabold text-slate-900 leading-[1.2] text-[22px] md:text-[36px] lg:text-[44px]">
            <span className="block md:inline md:whitespace-nowrap">
              Stop Driving Empty. Start Earning More.
            </span>
            <span className="block">
              All With <span className="text-brand-500">MoveShare</span>
            </span>
          </h1>

          {/* Подзаголовок: 14px на мобиле, 16px на md+ */}
          <p className="mt-3 md:mt-4 text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] text-slate-600">
            MoveShare is the B2B marketplace for long-distance moving companies
            to share jobs, reduce empty miles, and boost profits. No deadhead
            trips. No broker fees. Just smarter logistics.
          </p>

          {/* Кнопка: h-10, radius 12px на мобиле */}
          <div className="mt-4 md:mt-8">
            <a
              href="#register"
              className="inline-flex h-10 md:h-11 items-center justify-center rounded-[12px] bg-brand-500 px-4 md:px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
            >
              Get Started Free
            </a>
          </div>
        </div>

        {/* Превью-дашборда: уже на мобиле компактнее, с тонкой рамкой */}
        <div className="mt-6 md:mt-12">
          <div className="relative mx-auto max-w-[420px] md:max-w-5xl rounded-[16px] bg-white ring-1 ring-[#E7F0FF] shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
            <img
              src={heroImg}
              alt="MoveShare dashboard with job stats and earnings"
              className="w-full h-auto rounded-[16px]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
