"use client";

import Reveal from "./Reveal";

export default function HomeCards() {
  return (
    <section id="about" className="relative bg-bone text-ink">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="label flex items-center justify-center gap-2 text-ink/40">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              01 / Our home
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              A room built for slow evenings
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-relaxed text-ink/50">
              Low light, warm wood, and a counter that faces the knife. Nothing loud,
              nothing rushed — the room is designed to make you stay for the next course.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={60}>
            <figure className="group relative h-full min-h-[300px] overflow-hidden rounded-[26px] bg-ink">
              <img
                src="/img/home-a.jpg"
                alt="Salmon rolls on a black plate with a salmon rose"
                className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                width={1000}
                height={667}
              />
              <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/70 px-4 py-3 text-[0.68rem] uppercase tracking-[0.18em] text-bone/80 backdrop-blur">
                Salmon · avocado · sesame
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={140}>
            <article className="flex h-full flex-col justify-between rounded-[26px] border border-ink/10 bg-white p-7">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ember/10 text-ember">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M4 11h16M6 11a6 6 0 0 0 12 0M12 5v2" />
                    <path d="M3 17h18" />
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-[1.35rem] font-bold tracking-[-0.03em]">Soul space</h3>
                <p className="mt-2.5 text-[0.86rem] leading-relaxed text-ink/50">
                  Bare walls, one long counter and a playlist that never gets louder than
                  the room. Ask for the corner table if it&apos;s the two of you.
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("hush:reserve"))}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-ink/40"
              >
                Reserve it
                <span aria-hidden="true">→</span>
              </button>
            </article>
          </Reveal>

          <Reveal delay={220}>
            <article className="flex h-full flex-col justify-between rounded-[26px] border border-ink/10 bg-white p-7">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ember/10 text-ember">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="m12 3 2.4 5.4 5.9.6-4.4 4 1.2 5.8L12 15.9 6.9 18.8l1.2-5.8-4.4-4 5.9-.6Z" />
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-[1.35rem] font-bold tracking-[-0.03em]">Uniqueness</h3>
                <p className="mt-2.5 text-[0.86rem] leading-relaxed text-ink/50">
                  No two plates leave the counter the same. The cut, the cure and the
                  garnish follow the fish that arrived that morning, never a photo on a wall.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-5 border-t border-ink/10 pt-4 text-[0.68rem] uppercase tracking-[0.14em] text-ink/40">
                <span><b className="font-display text-[1.05rem] font-bold text-ink">12</b> seats</span>
                <span className="h-6 w-px bg-ink/10" />
                <span><b className="font-display text-[1.05rem] font-bold text-ink">2</b> sittings</span>
              </div>
            </article>
          </Reveal>

          <Reveal delay={300}>
            <figure className="group relative h-full min-h-[300px] overflow-hidden rounded-[26px] bg-ink">
              <img
                src="/img/home-d.jpg"
                alt="Maki rolls arranged on a black rectangular plate"
                className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                width={1000}
                height={667}
              />
              <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/70 px-4 py-3 text-[0.68rem] uppercase tracking-[0.18em] text-bone/80 backdrop-blur">
                Maki · cut to order
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
