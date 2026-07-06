import { Radio } from 'lucide-react';
import TeamAvatar from '../ui/TeamAvatar';

export default function ScoreBoard({ match }) {
  const inn = match?.innings?.[match.currentInningsIndex];
  const overs = inn ? `${inn.overs}.${inn.balls}` : '0.0';
  const isLive = match?.status === 'live';

  return (
    <section className="shine relative overflow-hidden rounded-3xl mesh-dark grid-pattern p-6 text-white shadow-2xl shadow-emerald-900/30 md:p-8">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
      <header className="relative flex flex-wrap items-center justify-between gap-3">
        <div>
          {isLive && (
            <span className="badge-live mb-2 inline-flex items-center gap-1.5">
              <Radio className="h-3 w-3 animate-pulse" /> Live
            </span>
          )}
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300/80">
            {match?.tournament?.name || 'Match center'}
          </p>
        </div>
        <p className="font-display text-xl text-emerald-300 sm:text-2xl">{overs} OV</p>
      </header>

      <div className="relative mt-8 grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="flex items-center gap-4">
          <TeamAvatar name={match?.teamA?.name} color={match?.teamA?.jerseyColor} size="lg" />
          <div>
            <p className="text-sm text-slate-400">Innings</p>
            <p className="text-xl font-bold">{match?.teamA?.name}</p>
          </div>
        </div>
        <p className="text-center font-display text-3xl text-slate-500">VS</p>
        <div className="flex items-center gap-4 md:flex-row-reverse md:text-right">
          <TeamAvatar name={match?.teamB?.name} color={match?.teamB?.jerseyColor} size="lg" />
          <div>
            <p className="text-sm text-slate-400">Bowling</p>
            <p className="text-xl font-bold">{match?.teamB?.name}</p>
          </div>
        </div>
      </div>

      {inn && (
        <p className="relative mt-8 text-center">
          <span className="font-display text-5xl leading-none sm:text-6xl md:text-7xl lg:text-8xl">{inn.runs}</span>
          <span className="text-2xl text-slate-400 sm:text-3xl md:text-4xl">/{inn.wickets}</span>
        </p>
      )}

      {match?.liveStreamUrl && (
        <a
          href={match.liveStreamUrl}
          target="_blank"
          rel="noreferrer"
          className="relative mt-6 inline-flex rounded-xl bg-amber-500/20 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-amber-400/30 hover:bg-amber-500/30"
        >
          Watch live stream →
        </a>
      )}
    </section>
  );
}
