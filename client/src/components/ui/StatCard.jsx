export default function StatCard({ icon: Icon, label, value, trend, accent = 'emerald', onClick }) {
  const accents = {
    emerald: 'from-emerald-500/10 to-emerald-500/5 text-emerald-600 ring-emerald-500/20',
    amber: 'from-amber-500/10 to-amber-500/5 text-amber-600 ring-amber-500/20',
    blue: 'from-blue-500/10 to-blue-500/5 text-blue-600 ring-blue-500/20',
    rose: 'from-rose-500/10 to-rose-500/5 text-rose-600 ring-rose-500/20',
  };
  const Tag = onClick ? 'button' : 'article';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`card-hover group w-full text-left ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className={`inline-flex rounded-xl bg-gradient-to-br p-3 ring-1 ${accents[accent]}`}>
        {Icon && <Icon className="h-5 w-5" />}
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-1 font-display text-4xl text-slate-900">{value}</p>
      {trend && <p className="mt-2 text-xs text-emerald-600">{trend}</p>}
    </Tag>
  );
}
