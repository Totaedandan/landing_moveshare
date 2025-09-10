// src/sections/Features.tsx
import imgProfit from "../assets/images/feature-profit.png";
import imgEfficiency from "../assets/images/feature-efficiency.png";
import imgTrust from "../assets/images/feature-trust.png";

// лёгкая утилита для классов без зависимостей
function cx(...a: Array<string | false | undefined>) {
  return a.filter(Boolean).join(" ");
}

type RowProps = {
  title: string;
  text: string;
  img: string;
  reverse?: boolean; // картинка справа на lg+
};

function FeatureRow({ title, text, img, reverse }: RowProps) {
  const imgOrderLg = reverse ? "lg:order-2" : "lg:order-1";
  const textOrderLg = reverse ? "lg:order-1" : "lg:order-2";

  return (
    <div
      className={cx(
        "relative grid items-center",
        // Мобайл: одна колонка. На lg делаем 2, у картинки фикс ширину 480
        reverse ? "lg:grid-cols-[1fr_480px]" : "lg:grid-cols-[480px_1fr]",
        // Гапы компактные на мобиле, больше на md+/lg
        "gap-5 md:gap-10 lg:gap-20"
      )}
    >
      {/* Background + Blur (как в Figma): скрываем на мобиле для производительности */}
      <div
        aria-hidden
        className={cx(
          "pointer-events-none absolute -z-10 hidden md:block h-[337px] w-[337px] rounded-full opacity-50 blur-[400px]",
          reverse
            ? "right-[8%] top-1/2 -translate-y-1/2"
            : "left-[8%] top-1/2 -translate-y-1/2"
        )}
        style={{ backgroundColor: "#60A5FA" }}
      />

      {/* Картинка — на мобиле ниже текста; на lg переставляем по reverse */}
      <figure
        className={cx(
          "order-2 overflow-hidden rounded-[16px] ring-1 ring-[#E7F0FF] shadow-sm",
          imgOrderLg
        )}
      >
        <img
          src={img}
          alt=""
          className="block h-auto w-full max-w-[480px] object-cover"
          loading="lazy"
          decoding="async"
        />
      </figure>

      {/* Текст — сверху на мобиле; на lg меняем порядок при необходимости */}
      <div className={cx("order-1", textOrderLg)}>
        <h3 className="font-montserrat text-[18px] md:text-[24px] lg:text-[28px] leading-[1.2] font-semibold text-slate-900">
          {title}
        </h3>
        <p className="mt-2 md:mt-3 max-w-[560px] text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] text-slate-600">
          {text}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6 space-y-10 md:space-y-16 lg:space-y-20">
        {/* 1) Turn Empty Miles Into Profit (картинка слева) */}
        <FeatureRow
          title="Turn Empty Miles Into Profit"
          text="Every empty trip is lost revenue. With MoveShare, you can monetize return routes, cover operational costs, and increase your profit per mile."
          img={imgProfit}
        />

        {/* 2) Keep Your Fleet Running Smarter (картинка справа) */}
        <FeatureRow
          reverse
          title="Keep Your Fleet Running Smarter"
          text="Stop wasting fuel, time, and capacity. MoveShare helps you optimize routes, fill trucks, and operate with maximum efficiency."
          img={imgEfficiency}
        />

        {/* 3) Partner With Verified Movers Only (картинка слева) */}
        <FeatureRow
          title="Partner With Verified Movers Only"
          text="MoveShare vets every company to ensure you only work with trusted movers. Plus, built-in chat and payments keep your jobs safe and secure."
          img={imgTrust}
        />
      </div>
    </section>
  );
}
