"use client";

import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[radial-gradient(120%_90%_at_78%_8%,#2a1512_0%,#151011_42%,#0a0a0b_100%)]"
    >
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-[104px] sm:px-8 lg:min-h-[86vh] lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-28 lg:pt-[124px]">
        <div className="relative z-10">
          <Reveal>
            <p className="label flex items-center gap-2.5 text-bone/45">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              Izakaya &amp; sushi counter — Damietta
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[clamp(2.9rem,6.2vw,5.1rem)] font-extrabold leading-[0.92] tracking-[-0.02em] [word-spacing:0.14em] text-bone">
              Hush Modern
              <br />
              Restaurant
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-7 max-w-[30rem] text-[0.98rem] leading-relaxed text-bone/55">
              Twelve seats, one binchō-tan grill, and fish that lands twice a week.
              Nigiri cut to order, rice seasoned warm, everything served the moment
              it&apos;s ready and not a minute before.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("hush:reserve"))}
                className="rounded-full bg-ember px-7 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_-14px_rgba(244,81,30,0.9)] transition hover:-translate-y-0.5 hover:bg-ember-2"
              >
                Reserve a Table
              </button>
              <a
                href="#menu"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-6 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-bone/75 transition hover:border-white/35 hover:text-bone"
              >
                See the menu
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.75rem] text-bone/35">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Open today · 12:00 — 00:30
              </span>
              <span className="hidden h-3 w-px bg-white/15 sm:block" />
              <span>2 counter seats left for tonight</span>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,81,30,0.22),transparent_68%)] blur-2xl"
            aria-hidden="true"
          />
          <Reveal delay={120} className="relative">
            <img
              src="/img/hero.jpg"
              alt="Assorted nigiri and maki on a dark platter"
              className="plate-mask float-slower relative mx-auto w-full max-w-[560px] object-cover"
              width={1400}
              height={933}
            />
          </Reveal>

          <div className="pointer-events-none absolute right-2 top-4 hidden h-16 w-16 rounded-full border border-white/10 sm:block" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-10 left-0 hidden h-2 w-2 rounded-full bg-ember/70 sm:block" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-24 left-8 hidden h-1.5 w-1.5 rounded-full bg-bone/30 sm:block" aria-hidden="true" />

          <Reveal delay={400}>
            <div className="absolute -bottom-2 left-0 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-2/85 px-4 py-3 backdrop-blur-md sm:left-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ember/15 text-ember">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M4 20V10m0 0 4-6 4 6m-8 0h8m4 10V6a2 2 0 0 1 4 0v14" />
                </svg>
              </span>
              <span>
                <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-bone/40">Chef&apos;s counter</span>
                <span className="block font-display text-[0.9rem] font-semibold text-bone">Omakase · 12 courses</span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="relative z-10 -mb-px block h-[42px] w-full text-bone sm:h-[58px]"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0 70 L0 34 L18 33.4 L36 34.5 L54 36.9 L72 35.1 L90 35.9 L108 36.7 L126 35.1 L144 37.2 L162 38.1 L180 39.1 L198 35.8 L216 37.0 L234 36.0 L252 39.5 L270 38.8 L288 35.4 L306 39.9 L324 39.5 L342 37.6 L360 37.0 L378 34.2 L396 33.0 L414 35.0 L432 32.1 L450 32.2 L468 31.8 L486 30.2 L504 31.7 L522 31.0 L540 32.5 L558 30.4 L576 30.5 L594 29.3 L612 29.8 L630 28.4 L648 27.3 L666 30.7 L684 30.5 L702 29.7 L720 29.1 L738 27.2 L756 26.9 L774 27.4 L792 26.6 L810 30.5 L828 29.0 L846 31.7 L864 29.9 L882 33.3 L900 33.3 L918 29.7 L936 31.3 L954 35.4 L972 33.8 L990 37.0 L1008 34.6 L1026 33.5 L1044 36.8 L1062 38.0 L1080 35.8 L1098 35.2 L1116 36.7 L1134 40.1 L1152 39.2 L1170 36.1 L1188 36.7 L1206 35.9 L1224 35.6 L1242 39.0 L1260 35.7 L1278 37.2 L1296 36.3 L1314 34.5 L1332 36.8 L1350 33.2 L1368 35.2 L1386 32.0 L1404 32.9 L1422 31.3 L1440 31.0 L1440 70 Z"
        />
      </svg>
    </section>
  );
}
