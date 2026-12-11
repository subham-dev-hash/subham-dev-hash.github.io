export function AlmanacDivider({ label }: { label?: string }) {
  return (
    <div
      className="mx-auto flex max-w-6xl items-center gap-4 px-4 sm:px-6"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#CFC7B8]" />
      <div className="flex items-center gap-2.5">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#C43B1B]"
        >
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <line x1="12" y1="1" x2="12" y2="5.5" stroke="#1E40AF" strokeWidth="1" />
          <line x1="12" y1="18.5" x2="12" y2="23" stroke="#1E40AF" strokeWidth="1" />
          <line x1="1" y1="12" x2="5.5" y2="12" stroke="#1E40AF" strokeWidth="1" />
          <line x1="18.5" y1="12" x2="23" y2="12" stroke="#1E40AF" strokeWidth="1" />
        </svg>
        {label ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#524E47]">
            {label}
          </span>
        ) : null}
      </div>
      <div className="h-px flex-1 bg-[#CFC7B8]" />
    </div>
  );
}
