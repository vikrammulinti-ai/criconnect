import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

export default function MyProfile() {
  const { user } = useSelector((s) => s.auth);
  const [form, setForm] = useState({
    playingRole: 'batsman',
    battingStyle: 'right',
    bowlingStyle: '',
    location: '',
    age: '',
  });
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/auth/me').then(({ data }) => {
      if (data.playerProfile) {
        setForm({
          playingRole: data.playerProfile.playingRole || 'batsman',
          battingStyle: data.playerProfile.battingStyle || 'right',
          bowlingStyle: data.playerProfile.bowlingStyle || '',
          location: data.playerProfile.location || '',
          age: data.playerProfile.age || '',
        });
      }
    }).finally(() => setLoading(false));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.put('/players/me', { ...form, age: form.age ? Number(form.age) : undefined });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <Loader />;

  return (
    <section className="mx-auto max-w-xl">
      <SectionTitle title="My player profile" subtitle={`Signed in as ${user?.name}`} />
      <form onSubmit={submit} className="card space-y-4">
        <select className="input" value={form.playingRole} onChange={(e) => setForm({ ...form, playingRole: e.target.value })}>
          <option value="batsman">Batsman</option>
          <option value="bowler">Bowler</option>
          <option value="all-rounder">All-rounder</option>
          <option value="wicket-keeper">Wicket-keeper</option>
        </select>
        <select className="input" value={form.battingStyle} onChange={(e) => setForm({ ...form, battingStyle: e.target.value })}>
          <option value="right">Right-hand bat</option>
          <option value="left">Left-hand bat</option>
        </select>
        <input className="input" placeholder="Bowling style (e.g. Right-arm fast)" value={form.bowlingStyle} onChange={(e) => setForm({ ...form, bowlingStyle: e.target.value })} />
        <input className="input" placeholder="City / area" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input className="input" type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
        {saved && <p className="text-sm text-emerald-600">Profile saved.</p>}
        <button type="submit" className="btn-primary w-full">Save profile</button>
      </form>
    </section>
  );
}
