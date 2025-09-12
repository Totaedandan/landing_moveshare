import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import logoUrl from "../assets/logos/moveshare-logo.svg";

const CONTACT = {
  phone: "+1 (857) 491 - 83 - 22",
  email: "moveshare@gmail.com",
  addr1: "123 Seaport Blvd, Suite 400,",
  addr2: "Boston, MA 02210, USA",
};

function LinkItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-link ${isActive ? "text-slate-900" : ""}`
      }
    >
      {children}
    </NavLink>
  );
}

export default function RootLayout() {
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  // плавный скролл к секции с поправкой на высоту хэдера
  const scrollToId = (id: string) => {
    const headerOffset = 72; // ~h-16 + бордер/зазор
    const doScroll = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(doScroll, 120);
    } else {
      doScroll();
    }
    setOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur">
        <div className="container h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToId("hero")}
            className="flex items-center gap-2"
            aria-label="MoveShare home"
          >
            <img src={logoUrl} alt="MoveShare logo" className="h-7 w-auto" />
          </button>

          {/* Desktop nav (скролл по секциям) */}
          <nav className="hidden md:flex items-center gap-6">
            <button className="nav-link" onClick={() => scrollToId("hero")}>
              Home
            </button>
            <button className="nav-link" onClick={() => scrollToId("how")}>
              How It Works?
            </button>
            <button className="nav-link" onClick={() => scrollToId("benefits")}>
              Benefits
            </button>
            <button className="nav-link" onClick={() => scrollToId("faq")}>
              FAQ
            </button>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <NavLink to="/login" className="btn-outline">
              Login
            </NavLink>
            <NavLink to="/register" className="btn-primary">
              Registration
            </NavLink>
          </div>

          {/* Mobile: CTA + burger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => scrollToId("cta")}
              className="inline-flex items-center rounded-lg bg-brand-500 hover:bg-brand-600
                         text-white px-3 py-1.5 text-sm font-semibold shadow-sm"
            >
              Get Started Free
            </button>

            <button
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2"
            >
              {/* бургер → крестик */}
              <span className="relative block w-5 h-[14px]">
                <span
                  className={`absolute inset-x-0 top-0 h-[2px] bg-slate-800 transition-transform duration-200 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute inset-x-0 top-1/2 -mt-[1px] h-[2px] bg-slate-800 transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-slate-800 transition-transform duration-200 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile dropdown + приятный стиль + тень */}
        {open && (
          <div className="md:hidden">
            {/* клик по фону закрывает меню */}
            <div
              className="fixed inset-0 z-40 bg-slate-900/5"
              onClick={() => setOpen(false)}
            />
            <div
              id="mobile-menu"
              className="relative z-50 border-t bg-white shadow-xl ring-1 ring-slate-100 rounded-b-2xl"
            >
              <div className="container py-3 flex flex-col gap-1">
                <button
                  onClick={() => scrollToId("hero")}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-sky-50"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToId("how")}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-sky-50"
                >
                  How It Works?
                </button>
                <button
                  onClick={() => scrollToId("benefits")}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-sky-50"
                >
                  Benefits
                </button>
                <button
                  onClick={() => scrollToId("faq")}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-sky-50"
                >
                  FAQ
                </button>

                <div className="pt-3 grid grid-cols-2 gap-3">
                  <NavLink to="/login" className="btn-outline text-center">
                    Login
                  </NavLink>
                  <NavLink to="/register" className="btn-primary text-center">
                    Registration
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

       {/* MAIN */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER — как в макете */}
      <footer className="border-t border-[#E7F0FF] bg-[#D9EAFE]">
        <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6 py-10 md:py-12">
          {/* Верхний блок */}
          <div className="grid gap-6 text-center md:text-left md:grid-cols-[auto_1fr_auto] md:items-center">
            {/* ЛОГО крупный */}
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <img src={logoUrl} alt="MoveShare logo" className="h-10 w-auto" />
            </div>

            {/* КОНТАКТЫ по центру, крупным */}
            <div className="space-y-2 text-[18px] leading-[28px] text-slate-900">
              <div>{CONTACT.phone}</div>
              <div>{CONTACT.email}</div>
              <div>{CONTACT.addr1}</div>
              <div>{CONTACT.addr2}</div>
            </div>

            {/* СОЦБЛОК справа / снизу на мобиле */}
            <div className="md:ml-auto">
              <p className="text-[20px] font-semibold text-slate-900 mb-3">Let’s get social</p>
              <div className="flex items-center justify-center md:justify-start gap-5 text-slate-800">
                {/* Telegram */}
                <a href="#" aria-label="Telegram"
                   className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 border-slate-800 hover:bg-white/20 transition-colors">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M21.5 4.5 3.8 11.4c-.8.3-.8 1.4 0 1.7l4.2 1.5 1.6 4.8c.2.7 1.1.8 1.6.3l2.9-3 4.3 3.1c.6.4 1.4.1 1.6-.6l2.7-13c.2-.9-.6-1.6-1.4-1.2Z"
                          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                    <path d="m9.5 14.7 8.2-7.1-6.6 9.3-.4 3.4-1.2-3.6Z" fill="currentColor"/>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" aria-label="Instagram"
                   className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 border-slate-800 hover:bg-white/20 transition-colors">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="17.7" cy="6.3" r="1.1" fill="currentColor" />
                  </svg>
                </a>
                {/* Facebook */}
                <a href="#" aria-label="Facebook"
                   className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 border-slate-800 hover:bg-white/20 transition-colors">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M14 9h3l-1 4h-2v7h-4v-7H8V9h2V8a4 4 0 0 1 4-4h3v4h-3c-.6 0-1 .4-1 1v1Z" fill="currentColor"/>
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href="#" aria-label="LinkedIn"
                   className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 border-slate-800 hover:bg-white/20 transition-colors">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M5 8h4v12H5zM7 3.5A2.5 2.5 0 1 1 7 8.5a2.5 2.5 0 0 1 0-5ZM11 8h3.8v1.7h.1c.6-.9 1.9-1.9 3.7-1.9C22 7.8 22.7 10.3 22.7 13.5V20H19v-5.2c0-1.2 0-2.8-1.7-2.8s-2.1 1.3-2.1 2.7V20H11V8Z" fill="currentColor"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Нижняя линия */}
          <div className="mt-8 border-t border-[#CFE1FF] pt-4 text-[12px] text-slate-600">
            <div className="flex items-center justify-between">
              <span>© {year} MoveShare, Inc. All rights reserved.</span>
              <div className="hidden sm:flex items-center gap-6">
                <a href="#" className="hover:text-slate-800">Privacy</a>
                <a href="#" className="hover:text-slate-800">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}