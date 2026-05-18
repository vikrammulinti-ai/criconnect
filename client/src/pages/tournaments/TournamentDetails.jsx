import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import TeamAvatar from '../../components/ui/TeamAvatar';

export default function TournamentDetails() {
  const { id } = useParams();
  const [tournament, setTournament] = useState(null);
  const [points, setPoints] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [allTeams, setAllTeams] = useState([]);
  const [addTeamId, setAddTeamId] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () =>
    Promise.all([
      api.get(`/tournaments/${id}`),
      api.get(`/tournaments/${id}/points-table`),
      api.get(`/analytics/tournament/${id}`),
      api.get('/teams'),
    ]).then(([t, p, a, teams]) => {
      setTournament(t.data.tournament);
      setPoints(p.data.pointsTable || []);
      setAnalytics(a.data);
      setAllTeams(teams.data.teams || []);
    });

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [id]);

  const registerTeam = async () => {
    if (!addTeamId) return;
    await api.post(`/tournaments/${id}/add-team`, { teamId: addTeamId });
    setAddTeamId('');
    await load();
  };

  if (loading) return <Loader />;
  if (!tournament) return <p>Not found</p>;

  const registered = new Set((tournament.teams || []).map((t) => t._id || t));

  return (
    <section className="space-y-8">
      <header className="card bg-gradient-to-r from-emerald-600 to-emerald-800 p-8 text-white">
        <span className="badge-gold bg-white/20 text-white">{tournament.format}</span>
        <h1 className="mt-2 font-display text-4xl">{tournament.name}</h1>
        <p className="mt-2 text-emerald-100">{tournament.venue} · {tournament.status}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={`/matches/new?tournament=${id}`} className="btn-primary bg-white text-emerald-800 hover:bg-emerald-50">
            <Plus className="h-4 w-4" /> Schedule match
          </Link>
          <Link to={`/tournaments/${id}/auction`} className="btn-ghost-light">Auction room</Link>
        </div>
      </header>

      <section className="card">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Registered teams</h2>
        <ul className="mb-6 flex flex-wrap gap-4">
          {(tournament.teams || []).map((t) => (
            <li key={t._id}>
              <Link to={`/teams/${t._id}`} className="flex items-center gap-2 rounded-xl border border-slate-100 px-4 py-2 hover:border-emerald-200">
                <TeamAvatar name={t.name} color={t.jerseyColor} size="sm" />
                <span className="font-medium">{t.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          <select className="input max-w-xs" value={addTeamId} onChange={(e) => setAddTeamId(e.target.value)}>
            <option value="">Add team…</option>
            {allTeams.filter((t) => !registered.has(t._id)).map((t) => (
              <option key={t._id} value={t._id}>{t.name}</option>
            ))}
          </select>
          <button type="button" className="btn-secondary" onClick={registerTeam}>Add</button>
        </div>
      </section>

      <section className="card overflow-x-auto">
        <h2 className="mb-4 font-semibold">Points table</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="py-2">Team</th>
              <th>P</th><th>W</th><th>L</th><th>Pts</th><th>NRR</th>
            </tr>
          </thead>
          <tbody>
            {points.map((row) => (
              <tr key={row.team?._id || row.team} className="border-b">
                <td className="py-2 font-medium">{row.team?.name || 'Team'}</td>
                <td>{row.played}</td>
                <td>{row.won}</td>
                <td>{row.lost}</td>
                <td>{row.points}</td>
                <td>{row.nrr?.toFixed?.(3) ?? row.nrr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {analytics && (
        <section className="grid gap-4 md:grid-cols-2">
          <article className="card">
            <h3 className="font-semibold text-amber-600">Orange cap</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {analytics.topScorers?.slice(0, 5).map((p) => (
                <li key={p._id}>{p.user?.name}: {p.career?.runs} runs</li>
              ))}
            </ul>
          </article>
          <article className="card">
            <h3 className="font-semibold text-purple-600">Purple cap</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {analytics.topWicketTakers?.slice(0, 5).map((p) => (
                <li key={p._id}>{p.user?.name}: {p.career?.wickets} wkts</li>
              ))}
            </ul>
          </article>
        </section>
      )}
    </section>
  );
}
