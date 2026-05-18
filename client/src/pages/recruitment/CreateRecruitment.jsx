import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import Loader from '../../components/common/Loader';

export default function CreateRecruitment() {
  const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState({
    title: '',
    roleNeeded: 'batsman',
    description: '',
    location: '',
    team: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/teams').then(({ data }) => setTeams(data.teams || [])).finally(() => setLoading(false));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/recruitment', form);
    navigate('/recruitment');
  };

  if (loading) return <Loader />;

  return (
    <section className="mx-auto max-w-xl">
      <SectionTitle title="Post recruitment" subtitle="Find bowlers, keepers, coaches for your squad." />
      <form onSubmit={submit} className="card space-y-4">
        <input className="input" placeholder="Post title (e.g. Need fast bowler)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <select className="input" value={form.roleNeeded} onChange={(e) => setForm({ ...form, roleNeeded: e.target.value })}>
          <option value="batsman">Batsman</option>
          <option value="bowler">Bowler</option>
          <option value="all-rounder">All-rounder</option>
          <option value="wicket-keeper">Wicket-keeper</option>
          <option value="coach">Coach</option>
        </select>
        <select className="input" value={form.team} onChange={(e) => setForm({ ...form, team: e.target.value })}>
          <option value="">Link to team (optional)</option>
          {teams.map((t) => (
            <option key={t._id} value={t._id}>{t.name}</option>
          ))}
        </select>
        <input className="input" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <textarea className="input min-h-28" placeholder="Describe what you need…" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <button type="submit" className="btn-primary w-full">Publish post</button>
      </form>
    </section>
  );
}
