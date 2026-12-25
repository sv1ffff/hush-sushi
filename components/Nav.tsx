"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import MenuSearch from "./MenuSearch";
import { navLinks } from "@/lib/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const reserve = () => {
    setMenuOpen(false);
    window.dispatchEvent(new Event("hush:reserve"));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] w-full max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:h-[86px]">
          <Logo />

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="label text-bone/55 transition-colors duration-300 hover:text-bone"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-bone/70 transition hover:border-white/25 hover:text-bone"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={reserve}
              className="hidden rounded-full bg-ember px-5 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-ember-2 sm:block"
            >
              Reserve
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-bone lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[1.5px] w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-ink transition-all duration-500 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/8 py-4 font-display text-[2rem] font-bold tracking-[-0.04em] text-bone"
              >
                <span className="mr-3 align-middle text-[0.65rem] font-medium tracking-[0.2em] text-ember">
                  0{index + 1}
                </span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="space-y-5">
            <button
              type="button"
              onClick={reserve}
              className="w-full rounded-full bg-ember px-6 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-white"
            >
              Reserve a table
            </button>
            <p className="text-[0.8rem] leading-relaxed text-bone/40">
              14 El-Gaish St, Damietta
              <br />
              Tue — Sun · 12:00 — 00:30
            </p>
          </div>
        </div>
      </div>

      <MenuSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
