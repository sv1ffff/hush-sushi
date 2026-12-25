"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { dishes } from "@/lib/site";

type Props = { open: boolean; onClose: () => void };

const tags = ["all", "nigiri", "maki", "grill", "small"] as const;

export default function MenuSearch({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<(typeof tags)[number]>("all");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dishes.filter((dish) => {
      const matchesTag = tag === "all" || dish.tag === tag;
      const matchesQuery =
        q.length === 0 ||
        dish.name.toLowerCase().includes(q) ||
        dish.note.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [query, tag]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-24 sm:pt-32">
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-md"
      />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-ink-2 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-bone/40" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the menu — otoro, yuzu, miso…"
            className="w-full bg-transparent text-[0.95rem] text-bone outline-none placeholder:text-bone/30"
          />
          <kbd className="hidden rounded-md border border-white/15 px-1.5 py-0.5 text-[0.65rem] text-bone/40 sm:block">
            ESC
          </kbd>
        </div>

        <div className="flex flex-wrap gap-2 px-5 py-3">
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              className={`rounded-full px-3 py-1 text-[0.7rem] uppercase tracking-[0.14em] transition ${
                tag === item
                  ? "bg-ember text-white"
                  : "border border-white/12 text-bone/50 hover:text-bone"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <ul className="max-h-[46vh] overflow-y-auto px-2 pb-4">
          {results.map((dish) => (
            <li key={dish.name}>
              <a
                href="#menu"
                onClick={onClose}
                className="flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition hover:bg-white/5"
              >
                <span>
                  <span className="block font-display text-[0.95rem] font-semibold text-bone">
                    {dish.name}
                  </span>
                  <span className="block text-[0.78rem] text-bone/40">{dish.note}</span>
                </span>
                <span className="shrink-0 text-[0.85rem] text-ember">{dish.price} EGP</span>
              </a>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-[0.85rem] text-bone/40">
              Nothing on the counter by that name.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
