"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: event.target.value });

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !form.message.trim()) {
      setError("Add your name and a short message so we can reply.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("That email doesn't look right.");
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 700);
  };

  if (status === "sent") {
    return (
      <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-[26px] border border-ink/10 bg-white p-8 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ember/10 text-ember">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-[1.4rem] font-bold tracking-[-0.03em]">Message sent</h3>
        <p className="mt-2 max-w-xs text-[0.86rem] leading-relaxed text-ink/50">
          Thanks, {form.name.split(" ")[0] || "friend"}. We answer between services — usually
          before the next one starts.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm({ name: "", email: "", phone: "", message: "" });
          }}
          className="mt-6 rounded-full border border-ink/15 px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-ink/40"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex h-full flex-col rounded-[26px] border border-ink/10 bg-white p-7">
      <h3 className="font-display text-[1.35rem] font-bold tracking-[-0.03em]">Send a message</h3>
      <p className="mt-1 text-[0.8rem] text-ink/45">Private dining, press, or a question about the fish.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-ink/40">Name</span>
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-ink/12 bg-bone/40 px-3.5 py-2.5 text-[0.88rem] text-ink outline-none transition placeholder:text-ink/25 focus:border-ember"
          />
        </label>
        <label className="block">
          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-ink/40">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@email.com"
            className="mt-1.5 w-full rounded-xl border border-ink/12 bg-bone/40 px-3.5 py-2.5 text-[0.88rem] text-ink outline-none transition placeholder:text-ink/25 focus:border-ember"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="text-[0.62rem] uppercase tracking-[0.18em] text-ink/40">Phone</span>
        <input
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder="+20 1XX XXX XXXX"
          className="mt-1.5 w-full rounded-xl border border-ink/12 bg-bone/40 px-3.5 py-2.5 text-[0.88rem] text-ink outline-none transition placeholder:text-ink/25 focus:border-ember"
        />
      </label>

      <label className="mt-3 block">
        <span className="text-[0.62rem] uppercase tracking-[0.18em] text-ink/40">Message</span>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us what you need…"
          className="mt-1.5 w-full resize-none rounded-xl border border-ink/12 bg-bone/40 px-3.5 py-2.5 text-[0.88rem] text-ink outline-none transition placeholder:text-ink/25 focus:border-ember"
        />
      </label>

      {error && <p className="mt-3 text-[0.78rem] text-ember-3">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 w-full rounded-full bg-ember px-6 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ember-2 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
