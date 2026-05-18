import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';

export default function CreateTournament() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    venue: '',
    college: '',
    format: 'T20',
    oversPerInnings: 20,
    startDate: '',
    endDate: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/tournaments', {
        ...form,
        oversPerInnings: Number(form.oversPerInnings),
        status: 'upcoming',
      });
      navigate(`/tournaments/${data.tournament._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create tournament');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl">
      <SectionTitle eyebrow="Leagues" title="Host tournament" subtitle="Set format, venue, and schedule." />
      <form onSubmit={submit} className="card space-y-4">
        <input className="input" placeholder="Tournament name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="input" placeholder="Venue" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
        <input className="input" placeholder="College / host" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
        <select className="input" value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })}>
          <option value="T10">T10</option>
          <option value="T20">T20</option>
          <option value="ODI">ODI</option>
        </select>
        <input className="input" type="number" min={1} placeholder="Overs per innings" value={form.oversPerInnings} onChange={(e) => setForm({ ...form, oversPerInnings: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <input className="input" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          <input className="input" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={loading}>{loading ? 'Creating…' : 'Create tournament'}</button>
      </form>
    </section>
  );
}
