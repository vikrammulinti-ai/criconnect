import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

export default function TournamentDetails() {
  const { id } = useParams();
  const [tournament, setTournament] = useState(null);
  const [points, setPoints] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/tournaments/${id}`),
      api.get(`/tournaments/${id}/points-table`),
      api.get(`/analytics/tournament/${id}`),
    ]).then(([t, p, a]) => {
      setTournament(t.data.tournament);
      setPoints(p.data.pointsTable || []);
      setAnalytics(a.data);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!tournament) return <p>Not found</p>;

  return (
    <section className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">{tournament.name}</h1>
        <p className="text-slate-600">{tournament.venue} · {tournament.format}</p>
        <Link to={`/tournaments/${id}/auction`} className="btn-secondary mt-4 inline-block text-sm">
          Auction room
        </Link>
      </header>

      {tournament.qrCode && (
        <img src={tournament.qrCode} alt="Tournament QR" className="h-28 w-28 rounded-lg border" />
      )}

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
          <div className="card">
            <h3 className="font-semibold text-amber-600">Orange cap — runs</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {analytics.topScorers?.slice(0, 5).map((p) => (
                <li key={p._id}>{p.user?.name}: {p.career?.runs}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="font-semibold text-purple-600">Purple cap — wickets</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {analytics.topWicketTakers?.slice(0, 5).map((p) => (
                <li key={p._id}>{p.user?.name}: {p.career?.wickets}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </section>
  );
}
