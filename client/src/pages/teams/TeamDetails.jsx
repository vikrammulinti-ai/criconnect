import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../../services/api';
import { idStr } from '../../utils/id';
import Loader from '../../components/common/Loader';
import TeamAvatar from '../../components/ui/TeamAvatar';
import SectionTitle from '../../components/ui/SectionTitle';
import FollowButton from '../../components/ui/FollowButton';
import Alert from '../../components/ui/Alert';

export default function TeamDetails() {
  const { id } = useParams();
  const { user } = useSelector((s) => s.auth);
  const [team, setTeam] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', college: '', jerseyColor: '#10b981' });
  const [notice, setNotice] = useState(null);

  const load = () =>
    Promise.all([api.get(`/teams/${id}`), api.get('/players')])
      .then(([t, p]) => {
        setTeam(t.data.team);
        setForm({
          name: t.data.team.name || '',
          college: t.data.team.college || '',
          jerseyColor: t.data.team.jerseyColor || '#10b981',
        });
        setPlayers(p.data.players || []);
      })
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, [id]);

  const addPlayer = async (playerId) => {
    await api.post(`/teams/${id}/add-player`, { playerId });
    const { data } = await api.get(`/teams/${id}`);
    setTeam(data.team);
  };

  const saveTeam = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put(`/teams/${id}`, form);
      setTeam(data.team);
      setEditing(false);
      setNotice({ type: 'success', message: 'Team updated.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.response?.data?.message || 'Update failed' });
    }
  };

  if (loading) return <Loader />;
  if (!team) return <p>Team not found</p>;

  const squadIds = new Set((team.players || []).map(idStr));
  const available = players.filter((p) => !squadIds.has(idStr(p)));
  const isOwner = user && idStr(team.owner) === idStr(user._id);

  return (
    <section>
      {notice && (
        <div className="mb-4">
          <Alert type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />
        </div>
      )}
      <header className="card flex flex-col gap-6 sm:flex-row sm:items-center">
        <TeamAvatar name={team.name} color={team.jerseyColor} size="lg" />
        <div className="flex-1">
          <h1 className="font-display text-3xl text-slate-900 sm:text-4xl">{team.name}</h1>
          <p className="text-slate-500">{team.college || 'Independent club'}</p>
          <p className="mt-2 text-sm font-semibold text-emerald-600">
            {team.record?.wins ?? 0}W · {team.record?.losses ?? 0}L
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {user?.token && <FollowButton type="team" targetId={id} />}
            {isOwner && (
              <button type="button" className="btn-secondary text-sm" onClick={() => setEditing(!editing)}>
                {editing ? 'Cancel edit' : 'Edit team'}
              </button>
            )}
          </div>
        </div>
        {team.qrCode && <img src={team.qrCode} alt="Team QR" className="h-24 w-24 rounded-xl border" />}
      </header>

      {editing && (
        <form onSubmit={saveTeam} className="card mt-6 space-y-3">
          <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input" placeholder="College" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          <input className="input" type="color" value={form.jerseyColor} onChange={(e) => setForm({ ...form, jerseyColor: e.target.value })} />
          <button type="submit" className="btn-primary">Save changes</button>
        </form>
      )}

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

      {isOwner && available.length > 0 && (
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
