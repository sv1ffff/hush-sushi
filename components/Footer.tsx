import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-ink">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[320px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(244,81,30,0.12),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[16rem] text-[0.85rem] leading-relaxed text-bone/40">
              A sushi counter and izakaya on the Damietta corniche. Twelve seats, two
              sittings a night, fish that lands twice a week.
            </p>
          </div>

          <div>
            <p className="label text-bone/30">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-bone/55">
              <li><a href="#home" className="transition hover:text-bone">Home</a></li>
              <li><a href="#about" className="transition hover:text-bone">Our home</a></li>
              <li><a href="#chef" className="transition hover:text-bone">The chef</a></li>
              <li><a href="#menu" className="transition hover:text-bone">Menu</a></li>
            </ul>
          </div>

          <div>
            <p className="label text-bone/30">Visit</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-bone/55">
              <li>14 El-Gaish St, Damietta</li>
              <li>Tue — Sun · 12:00 — 00:30</li>
              <li><a href="tel:+201000000000" className="transition hover:text-bone">+20 100 000 0000</a></li>
              <li><a href="mailto:hello@hush.rest" className="transition hover:text-bone">hello@hush.rest</a></li>
            </ul>
          </div>

          <div>
            <p className="label text-bone/30">Follow</p>
            <ul className="mt-4 space-y-2.5 text-[0.85rem] text-bone/55">
              <li><a href="#contact" className="transition hover:text-bone">Instagram</a></li>
              <li><a href="#contact" className="transition hover:text-bone">TikTok</a></li>
              <li><a href="#contact" className="transition hover:text-bone">Google Maps</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-6 text-[0.75rem] text-bone/30 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Hush — a concept restaurant. No affiliation with any real venue.</p>
          <p>
            Design &amp; build —{" "}
            <a
              href="https://saiff.cyou"
              target="_blank"
              rel="noreferrer"
              className="text-bone/55 underline decoration-white/20 underline-offset-4 transition hover:text-bone"
            >
              Saif Fikry
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
