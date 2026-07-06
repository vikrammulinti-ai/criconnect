import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Gavel, Plus } from 'lucide-react';
import api from '../../services/api';
import { idStr } from '../../utils/id';
import Loader from '../../components/common/Loader';
import TeamAvatar from '../../components/ui/TeamAvatar';
import FollowButton from '../../components/ui/FollowButton';

function TournamentDetailsPanel({ tournamentId }) {
  const { user } = useSelector((s) => s.auth);
  const [tournament, setTournament] = useState(null);
  const [points, setPoints] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [allTeams, setAllTeams] = useState([]);
  const [addTeamId, setAddTeamId] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [t, p, a, teams] = await Promise.all([
      api.get(`/tournaments/${tournamentId}`),
      api.get(`/tournaments/${tournamentId}/points-table`),
      api.get(`/analytics/tournament/${tournamentId}`),
      api.get('/teams'),
    ]);
    setTournament(t.data.tournament);
    setPoints(p.data.pointsTable || []);
    setAnalytics(a.data);
    setAllTeams(teams.data.teams || []);
  }, [tournamentId]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api.get(`/tournaments/${tournamentId}`),
      api.get(`/tournaments/${tournamentId}/points-table`),
      api.get(`/analytics/tournament/${tournamentId}`),
      api.get('/teams'),
    ])
      .then(([t, p, a, teams]) => {
        if (cancelled) return;
        setTournament(t.data.tournament);
        setPoints(p.data.pointsTable || []);
        setAnalytics(a.data);
        setAllTeams(teams.data.teams || []);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [tournamentId]);

  const registerTeam = async () => {
    if (!addTeamId) return;
    await api.post(`/tournaments/${tournamentId}/add-team`, { teamId: addTeamId });
    setAddTeamId('');
    await load();
  };

  const setupAuction = async () => {
    await api.post(`/auctions/tournament/${tournamentId}/setup`);
    window.location.href = `/tournaments/${tournamentId}/auction`;
  };

  const isOrganizer = ['admin', 'organizer'].includes(user?.role);

  if (loading) return <Loader />;
  if (!tournament) return <p>Not found</p>;

  const registered = new Set((tournament.teams || []).map(idStr));

  return (
    <section className="space-y-8">
      <header className="card bg-gradient-to-r from-emerald-600 to-emerald-800 p-6 text-white sm:p-8">
        <span className="badge-gold bg-white/20 text-white">{tournament.format}</span>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">{tournament.name}</h1>
        <p className="mt-2 text-emerald-100">{tournament.venue} · {tournament.status}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link to={`/matches/new?tournament=${tournamentId}`} className="btn-primary bg-white text-emerald-800 hover:bg-emerald-50">
            <Plus className="h-4 w-4" /> Schedule match
          </Link>
          {isOrganizer && (
            <button type="button" className="btn-ghost-light" onClick={setupAuction}>
              <Gavel className="h-4 w-4" /> Start auction
            </button>
          )}
          <Link to={`/tournaments/${tournamentId}/auction`} className="btn-ghost-light">Auction room</Link>
          {user?.token && <FollowButton type="tournament" targetId={tournamentId} className="btn-ghost-light text-sm" />}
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
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {isOrganizer && (
            <>
              <select className="input w-full sm:max-w-xs" value={addTeamId} onChange={(e) => setAddTeamId(e.target.value)}>
                <option value="">Add team…</option>
                {allTeams.filter((t) => !registered.has(idStr(t))).map((t) => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
              <button type="button" className="btn-secondary w-full sm:w-auto" onClick={registerTeam}>Add</button>
            </>
          )}
        </div>
      </section>

      <section className="card">
        <h2 className="mb-4 font-semibold">Points table</h2>
        <div className="table-responsive">
          <table>
            <thead>
              <tr className="border-b text-left text-slate-500">
                <th className="py-2 pr-4">Team</th>
                <th className="px-2">P</th>
                <th className="px-2">W</th>
                <th className="px-2">L</th>
                <th className="px-2">Pts</th>
                <th className="pl-2">NRR</th>
              </tr>
            </thead>
            <tbody>
              {points.map((row) => (
                <tr key={idStr(row.team)} className="border-b">
                  <td className="py-2 pr-4 font-medium">{row.team?.name || 'Team'}</td>
                  <td className="px-2">{row.played}</td>
                  <td className="px-2">{row.won}</td>
                  <td className="px-2">{row.lost}</td>
                  <td className="px-2">{row.points}</td>
                  <td className="pl-2">{row.nrr?.toFixed?.(3) ?? row.nrr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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

export default function TournamentDetails() {
  const { id } = useParams();
  return <TournamentDetailsPanel key={id} tournamentId={id} />;
}
