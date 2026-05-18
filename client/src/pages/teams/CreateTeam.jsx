import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#0f172a'];

export default function CreateTeam() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', college: '', jerseyColor: '#10b981' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/teams', form);
      navigate(`/teams/${data.team._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create team');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl">
      <SectionTitle eyebrow="Squads" title="Create team" subtitle="Name, college, and jersey color for your squad." />
      <form onSubmit={submit} className="card space-y-5">
        <label className="block">
          <span className="label">Team name</span>
          <input className="input mt-1" placeholder="e.g. Mumbai Strikers" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label className="block">
          <span className="label">College / club</span>
          <input className="input mt-1" placeholder="e.g. IIT Delhi" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
        </label>
        <fieldset>
          <span className="label">Jersey color</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`h-10 w-10 rounded-xl ring-2 ring-offset-2 ${form.jerseyColor === c ? 'ring-emerald-500' : 'ring-transparent'}`}
                style={{ backgroundColor: c }}
                onClick={() => setForm({ ...form, jerseyColor: c })}
              />
            ))}
          </div>
        </fieldset>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? 'Creating…' : 'Create team'}
        </button>
      </form>
    </section>
  );
}
