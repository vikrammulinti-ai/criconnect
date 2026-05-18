const RUNS = [0, 1, 2, 3, 4, 6];
const EXTRAS = [
  { key: 'wide', label: 'Wide' },
  { key: 'no_ball', label: 'No Ball' },
  { key: 'bye', label: 'Bye' },
  { key: 'leg_bye', label: 'Leg Bye' },
];

export default function BallControls({ onBall, disabled }) {
  return (
    <section className="card border-2 border-slate-900/5 bg-gradient-to-b from-white to-slate-50">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Scoring panel</p>
      <fieldset disabled={disabled} className="mt-4 space-y-6">
        <legend className="sr-only">Runs</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {RUNS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onBall({ runs: r })}
              className={`rounded-xl py-4 text-xl font-bold text-white shadow-md transition active:scale-95 ${
                r === 4 ? 'bg-gradient-to-br from-blue-500 to-blue-700' : r === 6 ? 'bg-gradient-to-br from-purple-500 to-purple-800' : 'bg-slate-800 hover:bg-emerald-600'
              }`}
            >
              {r}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onBall({ isWicket: true, runs: 0, wicketType: 'out' })}
            className="rounded-xl bg-gradient-to-br from-red-500 to-red-700 py-4 text-sm font-bold text-white shadow-lg shadow-red-500/30"
          >
            OUT
          </button>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Extras</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {EXTRAS.map((e) => (
              <button
                key={e.key}
                type="button"
                onClick={() =>
                  onBall({
                    extraType: e.key,
                    extraRuns: 1,
                    runs: e.key === 'wide' || e.key === 'no_ball' ? 1 : 0,
                  })
                }
                className="btn-secondary py-3 text-xs font-bold uppercase"
              >
                {e.label}
              </button>
            ))}
          </div>
        </div>
      </fieldset>
    </section>
  );
}
