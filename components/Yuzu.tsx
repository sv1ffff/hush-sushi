"use client";

import Reveal from "./Reveal";
import { dishes } from "@/lib/site";

const signature = dishes.filter((dish) => dish.tag === "maki" || dish.tag === "grill").slice(0, 4);

export default function Yuzu() {
  return (
    <section id="menu" className="relative overflow-hidden bg-ink-2">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 md:py-24 lg:gap-4 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <div>
          <Reveal>
            <p className="label flex items-center gap-2 text-bone/40">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              03 / Signature
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.0] tracking-[-0.045em] text-bone">
              Make it a yuzu thing,
              <br />
              <span className="text-ember">your sushi, your rules.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-bone/45">
              Ask for it and we&apos;ll finish any roll with yuzu kosho, shiso or a little
              charred citrus. The counter bends to your taste — the fish doesn&apos;t.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 max-w-md divide-y divide-white/8 border-y border-white/8">
              {signature.map((dish) => (
                <li key={dish.name} className="flex items-center justify-between gap-4 py-3">
                  <span className="font-display text-[0.95rem] font-semibold text-bone">{dish.name}</span>
                  <span className="hidden h-px flex-1 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.28)_0_2px,transparent_2px_7px)] sm:block" aria-hidden="true" />
                  <span className="text-[0.82rem] text-bone/40">{dish.note}</span>
                  <span className="shrink-0 text-[0.85rem] font-medium text-ember">{dish.price}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("hush:reserve"))}
              className="mt-9 rounded-full bg-ember px-7 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_-16px_rgba(244,81,30,0.9)] transition hover:-translate-y-0.5 hover:bg-ember-2"
            >
              Reserve the counter
            </button>
          </Reveal>
        </div>

        <div className="relative">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,81,30,0.2),transparent_70%)] blur-2xl"
            aria-hidden="true"
          />
          <Reveal delay={120}>
            <img
              src="/img/yuzu.jpg"
              alt="A platter of maki and sashimi on a dark surface"
              className="plate-mask-soft float-slow relative mx-auto w-full max-w-[560px] object-cover sm:max-w-[620px]"
              width={1100}
              height={1100}
            />
          </Reveal>
          <div className="pointer-events-none absolute right-6 top-6 hidden rotate-12 rounded-full border border-white/10 px-3 py-1 text-[0.6rem] uppercase tracking-[0.22em] text-bone/35 sm:block">
            yuzu kosho
          </div>
        </div>
      </div>
    </section>
  );
}
