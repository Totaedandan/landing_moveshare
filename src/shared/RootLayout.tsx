import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";
import logoUrl from "../assets/logos/moveshare-logo.svg";

/** Контакты из макета (мобайл) */
const CONTACT = {
  phone: "+1 (857) 491 - 83 - 22",
  email: "moveshare@gmail.com",
  addr1: "123 Seaport Blvd, Suite 400,",
  addr2: "Boston, MA 02210, USA",
};

function LinkItem({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "nav-link transition-colors",
          isActive ? "text-slate-900" : "text-slate-600 hover:text-slate-900",
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

export default function RootLayout() {
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#E7F0FF] bg-white/70 backdrop-blur">
        <div className="mx-auto w-full max-w-[1180px] h-16 px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <img src={logoUrl} alt="MoveShare logo" className="h-6 w-auto" />
            <span className="sr-only">MoveShare</span>
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            <LinkItem to="/">Home</LinkItem>
            <LinkItem to="/about">About</LinkItem>
            <LinkItem to="/faq">FAQ</LinkItem>
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <NavLink
              to="/login"
              className="px-4 py-2 rounded-[10px] border border-[#E7F0FF] text-slate-700 hover:bg-slate-50"
            >
              Login
            </NavLink>
            <NavLink
              to="/register"
              className="px-4 py-2 rounded-[10px] bg-[#5BA6FF] text-white hover:bg-[#4C95F0]"
            >
              Registration
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md border border-[#E7F0FF] px-3 py-2 text-slate-700"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block w-5 h-0.5 bg-slate-700 mb-1" />
            <span className="block w-5 h-0.5 bg-slate-700 mb-1" />
            <span className="block w-5 h-0.5 bg-slate-700" />
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="md:hidden border-t border-[#E7F0FF] bg-white">
            <div className="mx-auto w-full max-w-[1180px] px-4 py-3 flex flex-col gap-3">
              <LinkItem to="/" onClick={() => setOpen(false)}>Home</LinkItem>
              <LinkItem to="/about" onClick={() => setOpen(false)}>About</LinkItem>
              <LinkItem to="/faq" onClick={() => setOpen(false)}>FAQ</LinkItem>
              <div className="pt-2 flex gap-3">
                <NavLink to="/login" onClick={() => setOpen(false)}
                  className="grow text-center rounded-[10px] border border-[#E7F0FF] px-4 py-2">Login</NavLink>
                <NavLink to="/register" onClick={() => setOpen(false)}
                  className="grow text-center rounded-[10px] bg-[#5BA6FF] text-white px-4 py-2">Registration</NavLink>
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
