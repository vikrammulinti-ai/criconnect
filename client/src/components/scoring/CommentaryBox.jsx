import { MessageSquare } from 'lucide-react';

export default function CommentaryBox({ items = [] }) {
  return (
    <section className="card flex max-h-[28rem] flex-col overflow-hidden p-0">
      <header className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-5 py-4">
        <MessageSquare className="h-5 w-5 text-emerald-600" />
        <h3 className="font-semibold text-slate-900">Ball-by-ball</h3>
        <span className="ml-auto rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
          {items.length}
        </span>
      </header>
      <ul className="flex-1 space-y-0 overflow-y-auto p-3">
        {items.length === 0 ? (
          <li className="px-4 py-12 text-center text-sm text-slate-500">
            Commentary appears here as each ball is scored.
          </li>
        ) : (
          items.map((c, i) => (
            <li
              key={c.id || i}
              className={`rounded-xl px-4 py-3 text-sm ${
                i === 0 ? 'bg-emerald-50 font-medium text-emerald-900 ring-1 ring-emerald-100' : 'text-slate-700'
              }`}
            >
              {c.text}
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
