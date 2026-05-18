export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <span className="relative flex h-14 w-14">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-30" />
        <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 font-display text-xl text-white shadow-lg shadow-emerald-500/30">
          CC
        </span>
      </span>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}
