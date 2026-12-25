import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import { hours } from "@/lib/site";

const details = [
  {
    label: "Address",
    value: "14 El-Gaish St, Damietta",
    icon: (
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z M12 10.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" />
    ),
  },
  {
    label: "Reservations",
    value: "+20 100 000 0000",
    icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  },
  {
    label: "Email",
    value: "hello@hush.rest",
    icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  },
  {
    label: "Instagram",
    value: "@hush.sushi",
    icon: <path d="M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm8 1.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.5-1.2h.01" />,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative bg-bone text-ink">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="label flex items-center justify-center gap-2 text-ink/40">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              04 / Find us
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Contact Details
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-relaxed text-ink/50">
              Walk in at the counter, reserve one of the six tables. We answer messages
              between services, and the phone rings loudest after six.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[0.95fr_1.15fr_1fr]">
          <Reveal delay={60}>
            <figure className="relative h-full min-h-[380px] overflow-hidden rounded-[26px] bg-ink">
              <img
                src="/img/contact.jpg"
                alt="Charcoal-grilled salmon on a dark plate"
                className="h-full w-full object-cover"
                width={900}
                height={606}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-6 bottom-6">
                <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-bone/50">The room</span>
                <span className="mt-1 block font-display text-[1.05rem] font-semibold text-bone">
                  Six tables, one counter, no rush.
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={140}>
            <div className="flex h-full flex-col justify-between rounded-[26px] bg-ember p-7 text-white">
              <div>
                <h3 className="font-display text-[1.35rem] font-bold tracking-[-0.03em]">Hush Damietta</h3>
                <ul className="mt-6 space-y-4">
                  {details.map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                          {item.icon}
                        </svg>
                      </span>
                      <span>
                        <span className="block text-[0.58rem] uppercase tracking-[0.2em] text-white/60">{item.label}</span>
                        <span className="mt-0.5 block text-[0.9rem] font-medium">{item.value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 rounded-2xl bg-black/15 p-4">
                <p className="text-[0.58rem] uppercase tracking-[0.2em] text-white/60">Opening hours</p>
                <ul className="mt-2.5 space-y-1.5">
                  {hours.map((row) => (
                    <li key={row.day} className="flex items-center justify-between gap-3 text-[0.78rem]">
                      <span className="text-white/75">{row.day}</span>
                      <span className={row.time === "Closed" ? "text-white/45" : "font-medium"}>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
