import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BadgeCheck, Target, TrendingUp, Trophy } from 'lucide-react';
import api from '../../services/api';
import { idStr } from '../../utils/id';
import Loader from '../../components/common/Loader';
import StatCard from '../../components/ui/StatCard';
import FollowButton from '../../components/ui/FollowButton';
import Alert from '../../components/ui/Alert';

export default function PlayerDetails() {
  const { id } = useParams();
  const { user } = useSelector((s) => s.auth);
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const load = () => api.get(`/players/${id}`).then(({ data }) => setPlayer(data.player)).finally(() => setLoading(false));

  useEffect(() => { load(); }, [id]);

  const verify = async () => {
    try {
      await api.post(`/players/${id}/verify`, { badgeType: 'college_player' });
      setNotice({ type: 'success', message: 'Player verified.' });
      load();
    } catch (err) {
      setNotice({ type: 'error', message: err.response?.data?.message || 'Could not verify' });
    }
  };

  if (loading) return <Loader />;
  if (!player) return <p>Player not found</p>;

  const c = player.career || {};
  const dismissals = Math.max(1, (c.innings ?? 0) - (c.notOuts ?? 0));
  const avg = ((c.runs ?? 0) / dismissals).toFixed(2);
  const sr = c.ballsFaced ? ((c.runs / c.ballsFaced) * 100).toFixed(2) : '0';
  const econ = c.ballsBowled ? ((c.runsConceded / (c.ballsBowled / 6))).toFixed(2) : '0';
  const canVerify = ['admin', 'organizer'].includes(user?.role) && !player.isVerified;
  const userId = player.user?._id || player.user;

  return (
    <section>
      {notice && (
        <div className="mb-4">
          <Alert type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />
        </div>
      )}
      <header className="card flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-800 font-display text-4xl text-white">
          {player.user?.name?.[0]}
        </span>
        <div className="flex-1">
          <h1 className="font-display text-3xl text-slate-900 sm:text-4xl">{player.user?.name}</h1>
          <p className="capitalize text-emerald-600">{player.playingRole}</p>
          <p className="text-sm text-slate-500">{player.user?.college}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {player.isVerified && <span className="badge bg-emerald-500/10 text-emerald-700">Verified player</span>}
            {userId && user?.token && idStr(userId) !== idStr(user._id) && (
              <FollowButton type="user" targetId={userId} />
            )}
            {canVerify && (
              <button type="button" className="btn-primary text-sm" onClick={verify}>
                <BadgeCheck className="h-4 w-4" /> Verify player
              </button>
            )}
          </div>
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
