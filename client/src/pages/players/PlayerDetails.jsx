import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Target, TrendingUp, Trophy } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import StatCard from '../../components/ui/StatCard';

export default function PlayerDetails() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/players/${id}`).then(({ data }) => setPlayer(data.player)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!player) return <p>Player not found</p>;

  const c = player.career || {};
  const dismissals = Math.max(1, (c.innings ?? 0) - (c.notOuts ?? 0));
  const avg = ((c.runs ?? 0) / dismissals).toFixed(2);
  const sr = c.ballsFaced ? ((c.runs / c.ballsFaced) * 100).toFixed(2) : '0';
  const econ = c.ballsBowled ? ((c.runsConceded / (c.ballsBowled / 6))).toFixed(2) : '0';

  return (
    <section>
      <header className="card flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-800 font-display text-4xl text-white">
          {player.user?.name?.[0]}
        </span>
        <div>
          <h1 className="font-display text-3xl text-slate-900 sm:text-4xl">{player.user?.name}</h1>
          <p className="capitalize text-emerald-600">{player.playingRole}</p>
          <p className="text-sm text-slate-500">{player.user?.college}</p>
          {player.isVerified && <span className="badge mt-2 bg-emerald-500/10 text-emerald-700">Verified player</span>}
        </div>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Trophy} label="Matches" value={c.matches ?? 0} accent="emerald" />
        <StatCard icon={TrendingUp} label="Runs" value={c.runs ?? 0} accent="amber" />
        <StatCard icon={Target} label="Wickets" value={c.wickets ?? 0} accent="blue" />
        <StatCard icon={TrendingUp} label="Highest" value={c.highestScore ?? 0} accent="rose" />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <article className="card text-center">
          <p className="text-xs font-bold uppercase text-slate-500">Batting avg</p>
          <p className="font-display text-3xl text-slate-900">{avg}</p>
        </article>
        <article className="card text-center">
          <p className="text-xs font-bold uppercase text-slate-500">Strike rate</p>
          <p className="font-display text-3xl text-slate-900">{sr}</p>
        </article>
        <article className="card text-center">
          <p className="text-xs font-bold uppercase text-slate-500">Economy</p>
          <p className="font-display text-3xl text-slate-900">{econ}</p>
        </article>
      </div>
    </section>
  );
}
