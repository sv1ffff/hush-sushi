import Reveal from "./Reveal";

const notes = [
  {
    n: "01",
    title: "Knife work",
    body: "Single-bevel yanagiba, sharpened every morning before service. Every cut is sized for one bite — never two.",
  },
  {
    n: "02",
    title: "Seasonal sourcing",
    body: "Hamachi in winter, sea bream in spring. The menu follows the boats and the market, not the calendar on the wall.",
  },
];

const last = {
  n: "03",
  title: "Counter service",
  body: "Everything is handed to you across the wood, with a word on where it came from and how to eat it.",
};

export default function ChefBand() {
  return (
    <section id="chef" className="relative overflow-hidden bg-ink">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,81,30,0.14),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="label flex items-center justify-center gap-2 text-bone/40">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              02 / The counter
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-bone">
              Our Chef, May Susia
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed text-bone/45">
              Twenty years between Tokyo and Cairo, one rule: nothing leaves the counter
              that she wouldn&apos;t eat herself.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {notes.map((note, index) => (
            <Reveal key={note.n} delay={60 + index * 70}>
              <article className="flex h-full flex-col rounded-[26px] border border-white/8 bg-ink-2 p-7 transition-colors duration-500 hover:border-ember/40">
                <span className="font-display text-[0.7rem] font-semibold tracking-[0.22em] text-ember">{note.n}</span>
                <h3 className="mt-5 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-bone">{note.title}</h3>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-bone/40">{note.body}</p>
              </article>
            </Reveal>
          ))}

          <Reveal delay={200}>
            <figure className="group relative h-full min-h-[260px] overflow-hidden rounded-[26px] bg-ink-3">
              <img
                src="/img/chef.jpg"
                alt="Nigiri lined up on a dark slate plate"
                className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]"
                width={900}
                height={1125}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-70" />
              <figcaption className="absolute inset-x-5 bottom-5">
                <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-bone/50">Chef&apos;s selection</span>
                <span className="mt-1 block font-display text-[0.95rem] font-semibold text-bone">Seven pieces, one sitting</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={270}>
            <article className="flex h-full flex-col rounded-[26px] border border-white/8 bg-ink-2 p-7 transition-colors duration-500 hover:border-ember/40">
              <span className="font-display text-[0.7rem] font-semibold tracking-[0.22em] text-ember">{last.n}</span>
              <h3 className="mt-5 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-bone">{last.title}</h3>
              <p className="mt-3 text-[0.85rem] leading-relaxed text-bone/40">{last.body}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
