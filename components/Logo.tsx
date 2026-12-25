type Props = { className?: string; compact?: boolean };

export default function Logo({ className = "", compact = false }: Props) {
  return (
    <a href="#home" className={`group flex items-center gap-2.5 ${className}`} aria-label="Hush — home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-ember transition-transform duration-500 group-hover:rotate-[10deg]">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <circle cx="32" cy="32" r="17" fill="none" stroke="#0a0a0b" strokeWidth="6" />
          <circle cx="32" cy="32" r="6" fill="#0a0a0b" />
          <circle cx="49" cy="15" r="3.2" fill="#0a0a0b" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.06em] text-bone">
          hush
        </span>
      )}
    </a>
  );
}
