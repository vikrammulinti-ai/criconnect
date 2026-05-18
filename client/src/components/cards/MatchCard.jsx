import { Link } from 'react-router-dom';
import { ChevronRight, Radio, Video } from 'lucide-react';
import TeamAvatar from '../ui/TeamAvatar';

export default function MatchCard({ match }) {
  const isLive = match.status === 'live';
  const teamA = match.teamA;
  const teamB = match.teamB;
  const inn = match.innings?.[match.currentInningsIndex];
  const teamAId = teamA?._id?.toString?.() || teamA?._id;
  const battingId = inn?.team?.toString?.() || inn?.team;
  const showScoreA = inn && teamAId === battingId;
  const showScoreB = inn && !showScoreA;

  return (
    <Link
      to={`/matches/${match._id}`}
      className={`card-hover group relative block overflow-hidden p-0 ${isLive ? 'ring-2 ring-red-500/30' : ''}`}
    >
      {isLive && <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-red-500 to-rose-600" />}
      <div className="p-5">
        <header className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {match.tournament?.name || 'Friendly match'}
          </span>
          {isLive ? (
            <span className="badge-live live-pulse flex items-center gap-1">
              <Radio className="h-3 w-3" /> Live
            </span>
          ) : (
            <span className="badge rounded-full bg-slate-100 text-slate-500 ring-slate-200">{match.status}</span>
          )}
        </header>

        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-3">
            <TeamAvatar name={teamA?.name} color={teamA?.jerseyColor} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-slate-900">{teamA?.name || 'Team A'}</p>
              {showScoreA && (
                <p className="font-display text-3xl leading-none text-emerald-600">
                  {inn.runs}<span className="text-lg text-slate-400">/{inn.wickets}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 px-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">vs</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          </div>

          <div className="flex items-center gap-3">
            <TeamAvatar name={teamB?.name} color={teamB?.jerseyColor} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-slate-900">{teamB?.name || 'Team B'}</p>
              {showScoreB && (
                <p className="font-display text-3xl leading-none text-emerald-600">
                  {inn.runs}<span className="text-lg text-slate-400">/{inn.wickets}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            {match.liveStreamUrl && (
              <span className="flex items-center gap-1 text-emerald-600">
                <Video className="h-3.5 w-3.5" /> Stream
              </span>
            )}
            {inn && <span>{inn.overs}.{inn.balls} overs</span>}
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-emerald-600 opacity-0 transition group-hover:opacity-100">
            View <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
