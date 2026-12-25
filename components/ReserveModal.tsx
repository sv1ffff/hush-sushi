"use client";

import { useCallback, useEffect, useState } from "react";

const times = [
  "12:30", "13:00", "13:30", "14:00", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30",
];

type Confirmed = { name: string; date: string; time: string; guests: string };

export default function ReserveModal() {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");
  const [confirmed, setConfirmed] = useState<Confirmed | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "20:00", guests: "2", notes: "" });

  useEffect(() => {
    const now = new Date();
    const iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    setToday(iso);
    setForm((value) => (value.date ? value : { ...value, date: iso }));
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setConfirmed(null);
      setOpen(true);
    };
    window.addEventListener("hush:reserve", onOpen);
    return () => window.removeEventListener("hush:reserve", onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  if (!open) return null;

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirmed({ name: form.name.trim() || "Guest", date: form.date, time: form.time, guests: form.guests });
  };

  const prettyDate = confirmed
    ? new Date(`${confirmed.date}T12:00:00`).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "";

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-4 py-8">
      <button type="button" aria-label="Close reservation" onClick={close} className="absolute inset-0 bg-ink/85 backdrop-blur-md" />
      <div className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 p-6 shadow-[0_40px_140px_rgba(0,0,0,0.8)] sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-bone/60 transition hover:text-bone"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {confirmed ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ember/15 text-ember">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h3 className="mt-5 font-display text-2xl font-bold text-bone">Table held, {confirmed.name.split(" ")[0]}.</h3>
            <p className="mx-auto mt-2 max-w-xs text-[0.9rem] leading-relaxed text-bone/50">
              {confirmed.guests} {confirmed.guests === "1" ? "guest" : "guests"} · {prettyDate} · {confirmed.time}.
              We&apos;ll confirm by message within the hour.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-6 w-full rounded-full bg-ember px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ember-2"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="label text-ember">Reservations</p>
            <h3 className="mt-2 font-display text-[1.7rem] font-bold leading-tight text-bone">Book the counter</h3>
            <p className="mt-1 text-[0.85rem] text-bone/40">Six tables, twelve counter seats. Two sittings a night.</p>

            <form onSubmit={submit} className="mt-6 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="label text-bone/40">Date</span>
                  <input
                    type="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={(event) => setForm({ ...form, date: event.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-ink px-3 py-2.5 text-[0.88rem] text-bone outline-none transition focus:border-ember"
                  />
                </label>
                <label className="block">
                  <span className="label text-bone/40">Time</span>
                  <select
                    value={form.time}
                    onChange={(event) => setForm({ ...form, time: event.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-ink px-3 py-2.5 text-[0.88rem] text-bone outline-none transition focus:border-ember"
                  >
                    {times.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="label text-bone/40">Guests</span>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {["1", "2", "3", "4", "5", "6", "7", "8"].map((guests) => (
                    <button
                      key={guests}
                      type="button"
                      onClick={() => setForm({ ...form, guests })}
                      className={`h-9 w-9 rounded-full text-[0.8rem] transition ${
                        form.guests === guests
                          ? "bg-ember text-white"
                          : "border border-white/10 text-bone/60 hover:border-white/30 hover:text-bone"
                      }`}
                    >
                      {guests}
                    </button>
                  ))}
                </div>
              </label>

              <label className="block">
                <span className="label text-bone/40">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-ink px-3 py-2.5 text-[0.88rem] text-bone outline-none transition placeholder:text-bone/25 focus:border-ember"
                />
              </label>

              <label className="block">
                <span className="label text-bone/40">Phone</span>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  placeholder="+20 1XX XXX XXXX"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-ink px-3 py-2.5 text-[0.88rem] text-bone outline-none transition placeholder:text-bone/25 focus:border-ember"
                />
              </label>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-ember px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ember-2"
              >
                Confirm reservation
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
