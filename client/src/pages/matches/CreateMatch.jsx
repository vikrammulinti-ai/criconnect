import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import Loader from '../../components/common/Loader';

export default function CreateMatch() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tournamentFromUrl = searchParams.get('tournament') || '';

  const [form, setForm] = useState({
    teamA: '',
    teamB: '',
    tournament: tournamentFromUrl,
    venue: '',
    scheduledAt: '',
    oversLimit: 20,
    liveStreamUrl: '',
  });
  const [error, setError] = useState('');
  const [teams, setTeams] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setForm((f) => ({ ...f, tournament: tournamentFromUrl }));
  }, [tournamentFromUrl]);

  useEffect(() => {
    Promise.all([api.get('/teams'), api.get('/tournaments')])
      .then(([t, tr]) => {
        setTeams(t.data.teams || []);
        setTournaments(tr.data.tournaments || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (form.teamA === form.teamB) {
      setError('Select two different teams');
      return;
    }
    try {
      const { data } = await api.post('/matches', {
        ...form,
        oversLimit: Number(form.oversLimit),
        tournament: form.tournament || undefined,
        scheduledAt: form.scheduledAt || undefined,
      });
      navigate(`/matches/${data.match._id}/start`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to schedule match');
    }
  };

  if (loading) return <Loader />;

  return (
    <section className="mx-auto max-w-xl">
      <SectionTitle eyebrow="Fixtures" title="Schedule match" subtitle="Pick teams, venue, and optional stream link." />
      <form onSubmit={submit} className="card space-y-4">
        <select className="input" value={form.tournament} onChange={(e) => setForm({ ...form, tournament: e.target.value })}>
          <option value="">No tournament (friendly)</option>
          {tournaments.map((t) => (
            <option key={t._id} value={t._id}>{t.name}</option>
          ))}
        </select>
        <select className="input" value={form.teamA} onChange={(e) => setForm({ ...form, teamA: e.target.value })} required>
          <option value="">Team A</option>
          {teams.map((t) => (
            <option key={t._id} value={t._id}>{t.name}</option>
          ))}
        </select>
        <select className="input" value={form.teamB} onChange={(e) => setForm({ ...form, teamB: e.target.value })} required>
          <option value="">Team B</option>
          {teams.map((t) => (
            <option key={t._id} value={t._id}>{t.name}</option>
          ))}
        </select>
        <input className="input" placeholder="Venue" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
        <input className="input" type="datetime-local" value={form.scheduledAt} onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })} />
        <input className="input" type="number" min={1} placeholder="Overs limit" value={form.oversLimit} onChange={(e) => setForm({ ...form, oversLimit: e.target.value })} />
        <input className="input" placeholder="YouTube / stream URL (optional)" value={form.liveStreamUrl} onChange={(e) => setForm({ ...form, liveStreamUrl: e.target.value })} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full">Schedule & set lineup</button>
      </form>
    </section>
  );
}
