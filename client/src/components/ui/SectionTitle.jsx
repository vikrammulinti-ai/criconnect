export default function SectionTitle({ eyebrow, title, subtitle, action, dark = false }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <p className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? 'text-emerald-300' : 'text-emerald-600'}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`section-title mt-1 ${dark ? 'text-white' : ''}`}>{title}</h2>
        {subtitle && (
          <p className={`mt-2 max-w-xl text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 w-full sm:w-auto">{action}</div>}
    </header>
  );
}
