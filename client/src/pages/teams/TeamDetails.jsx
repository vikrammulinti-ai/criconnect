import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';
import { idStr } from '../../utils/id';
import Loader from '../../components/common/Loader';
import TeamAvatar from '../../components/ui/TeamAvatar';
import SectionTitle from '../../components/ui/SectionTitle';

export default function TeamDetails() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get(`/teams/${id}`), api.get('/players')])
      .then(([t, p]) => {
        setTeam(t.data.team);
        setPlayers(p.data.players || []);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const addPlayer = async (playerId) => {
    await api.post(`/teams/${id}/add-player`, { playerId });
    const { data } = await api.get(`/teams/${id}`);
    setTeam(data.team);
  };

  if (loading) return <Loader />;
  if (!team) return <p>Team not found</p>;

  const squadIds = new Set((team.players || []).map(idStr));
  const available = players.filter((p) => !squadIds.has(idStr(p)));

  return (
    <section>
      <header className="card flex flex-col gap-6 sm:flex-row sm:items-center">
        <TeamAvatar name={team.name} color={team.jerseyColor} size="lg" />
        <div className="flex-1">
          <h1 className="font-display text-3xl text-slate-900 sm:text-4xl">{team.name}</h1>
          <p className="text-slate-500">{team.college || 'Independent club'}</p>
          <p className="mt-2 text-sm font-semibold text-emerald-600">
            {team.record?.wins ?? 0}W · {team.record?.losses ?? 0}L
          </p>
        </div>
        {team.qrCode && <img src={team.qrCode} alt="Team QR" className="h-24 w-24 rounded-xl border" />}
      </header>

      <section className="mt-10">
        <SectionTitle title="Squad" subtitle={`${team.players?.length || 0} players`} />
        <ul className="grid gap-3 sm:grid-cols-2">
          {(team.players || []).map((p) => (
            <li key={p._id} className="card flex items-center gap-3 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                {p.user?.name?.[0] || '?'}
              </span>
              <div>
                <Link to={`/players/${p._id}`} className="font-semibold hover:text-emerald-600">
                  {p.user?.name || 'Player'}
                </Link>
                <p className="text-xs capitalize text-slate-500">{p.playingRole}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {available.length > 0 && (
        <section className="mt-10">
          <SectionTitle eyebrow="Manage" title="Add player to squad" />
          <ul className="space-y-2">
            {available.slice(0, 8).map((p) => (
              <li key={p._id} className="card flex items-center justify-between py-3">
                <span>{p.user?.name}</span>
                <button type="button" className="btn-secondary text-xs" onClick={() => addPlayer(p._id)}>
                  Add
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
