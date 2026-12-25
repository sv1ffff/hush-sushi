const items = [
  "Omakase · 12 courses",
  "Binchō-tan grill",
  "Cut to order",
  "Damietta · Egypt",
  "Counter seats · 12",
  "Fish twice a week",
];

export default function Strip() {
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-bone py-4">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink/55">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-ember" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
