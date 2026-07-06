import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Medal } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

function PlayersLeaderboard({ sort }) {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api.get(`/players/leaderboard?sort=${sort === 'wickets' ? 'wickets' : 'runs'}`)
      .then(({ data }) => {
        if (!cancelled) setPlayers(data.players || []);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [sort]);

  if (loading) return <Loader />;

  return (
    <ol className="space-y-3">
      {players.map((p, i) => (
        <li key={p._id}>
          <Link to={`/players/${p._id}`} className="card-hover flex items-center gap-4 p-4 sm:p-5">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-2xl ${i === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white' : i === 1 ? 'bg-slate-200 text-slate-700' : i === 2 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'}`}>
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 font-semibold text-slate-900">
                {p.user?.name}
                {p.isVerified && <span className="badge bg-emerald-500/10 text-emerald-700 ring-emerald-500/20">Verified</span>}
              </p>
              <p className="text-sm capitalize text-slate-500">{p.playingRole}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl text-emerald-600">{sort === 'wickets' ? p.career?.wickets : p.career?.runs}</p>
              <p className="text-xs text-slate-500">{sort === 'wickets' ? `${p.career?.runs} runs` : `${p.career?.wickets} wkts`}</p>
            </div>
            {i < 3 && <Medal className="hidden h-5 w-5 text-amber-500 sm:block" />}
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default function Players() {
  const [sort, setSort] = useState('runs');

  return (
    <section>
      <SectionTitle
        eyebrow="Rankings"
        title="Player leaderboard"
        subtitle="Runs, wickets, and verified college talent."
        action={
          <div className="flex gap-2">
            <button type="button" className={`rounded-full px-3 py-1.5 text-sm font-semibold ${sort === 'runs' ? 'bg-emerald-600 text-white' : 'bg-white ring-1 ring-slate-200'}`} onClick={() => setSort('runs')}>Runs</button>
            <button type="button" className={`rounded-full px-3 py-1.5 text-sm font-semibold ${sort === 'wickets' ? 'bg-emerald-600 text-white' : 'bg-white ring-1 ring-slate-200'}`} onClick={() => setSort('wickets')}>Wickets</button>
          </div>
        }
      />
      <PlayersLeaderboard key={sort} sort={sort} />
    </section>
  );
}
