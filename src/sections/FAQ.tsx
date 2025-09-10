// src/sections/FAQ.tsx
import { useId, useState } from "react";

type FaqItem = { q: string; a: string };

const ITEMS: FaqItem[] = [
  {
    q: "How does MoveShare verify movers?",
    a: "Every company is verified with DOT/MC registration, insurance checks, and compliance reviews. You only work with trusted, professional movers.",
  },
  {
    q: "How are payments handled? Is it secure?",
    a: "Payments are processed directly through MoveShare’s secure system. Funds are released once the job is confirmed as completed.",
  },
  {
    q: "What are the insurance requirements to join?",
    a: "You’ll need active DOT/MC registration and standard liability insurance. This ensures a safe and professional marketplace.",
  },
  {
    q: "What happens if there’s a dispute with a job?",
    a: "MoveShare provides built-in dispute resolution and support, ensuring fair outcomes and protecting both sides.",
  },
];

export default function FAQ() {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0); // первый открыт по умолчанию

  return (
    <section id="faq" className="py-10 md:py-20">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
        {/* Заголовок: 2 строки, 'Questions' синим; мобайл компактнее */}
        <h2 className="text-center font-montserrat font-extrabold tracking-[-0.01em] text-slate-900 leading-[1.1]">
          <span className="block text-[22px] md:text-[36px] lg:text-[42px]">
            Frequently Asked
          </span>
          <span className="block text-brand-500 text-[22px] md:text-[36px] lg:text-[42px]">
            Questions
          </span>
        </h2>

        {/* Подпись 16px + фиксированный перенос после 'save time,' на md+ */}
        <p className="mx-auto mt-3 max-w-[980px] text-center text-[16px] leading-[26px] text-slate-500">
          We’ve got answers. Learn how our platform helps logistics companies save time,
          <br className="hidden md:block" />
          reduce costs, and move freight faster — with no middlemen.
        </p>

        {/* Аккордеон */}
        <div className="mx-auto mt-8 md:mt-10 max-w-[960px] space-y-3 md:space-y-4">
          {ITEMS.map((item, i) => {
            const expanded = open === i;
            const btnId = `${baseId}-btn-${i}`;
            const panelId = `${baseId}-panel-${i}`;

            return (
              <div
                key={i}
                className="rounded-[16px] bg-white ring-1 ring-[#E7F0FF] shadow-sm"
              >
                <button
                  id={btnId}
                  aria-controls={panelId}
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full items-center gap-4 px-4 py-4 md:px-6 md:py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 rounded-[16px]"
                >
                  {/* Вопрос: Roboto 20px / 500 / 100% (как в фигме) */}
                  <span className="flex-1 font-roboto text-[20px] leading-[1] font-medium text-slate-900">
                    {item.q}
                  </span>

                  {/* Плюс/минус — крупнее на мобиле для тач-таргета */}
                  <span
                    className="inline-flex h-7 w-7 md:h-6 md:w-6 shrink-0 items-center justify-center rounded-md border border-[#E7F0FF] text-slate-500"
                    aria-hidden
                  >
                    {expanded ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </button>

                {expanded && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="-mt-1 px-4 pb-4 md:px-6 md:pb-6"
                  >
                    <p className="text-[16px] leading-[26px] text-slate-600">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
