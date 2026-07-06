import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';
import Alert from '../../components/ui/Alert';
import { changePassword, clearPasswordMessage } from '../../store/authSlice';

export default function MyProfile() {
  const dispatch = useDispatch();
  const { user, loading, error, passwordMessage } = useSelector((s) => s.auth);
  const [form, setForm] = useState({
    playingRole: 'batsman',
    battingStyle: 'right',
    bowlingStyle: '',
    location: '',
    age: '',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwError, setPwError] = useState('');
  const [profileLoading, setProfileLoading] = useState(true);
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
    }).finally(() => setProfileLoading(false));
  }, []);

  useEffect(() => () => dispatch(clearPasswordMessage()), [dispatch]);

  const submit = async (e) => {
    e.preventDefault();
    await api.put('/players/me', { ...form, age: form.age ? Number(form.age) : undefined });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const submitPassword = async (e) => {
    e.preventDefault();
    setPwError('');
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError('New passwords do not match');
      return;
    }
    const res = await dispatch(changePassword({
      currentPassword: pwForm.currentPassword,
      newPassword: pwForm.newPassword,
    }));
    if (changePassword.fulfilled.match(res)) {
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    }
  };

  if (profileLoading) return <Loader />;

  return (
    <section className="mx-auto max-w-xl space-y-10">
      <div>
        <SectionTitle title="My player profile" subtitle={`Signed in as ${user?.name} (${user?.role})`} />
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
          {saved && <Alert type="success" message="Profile saved." />}
          <button type="submit" className="btn-primary w-full">Save profile</button>
        </form>
      </div>

      <div>
        <SectionTitle eyebrow="Security" title="Change password" subtitle="Update your account password." />
        <form onSubmit={submitPassword} className="card space-y-4">
          <input className="input" type="password" placeholder="Current password" value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} required autoComplete="current-password" />
          <input className="input" type="password" placeholder="New password (min 6)" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} required minLength={6} autoComplete="new-password" />
          <input className="input" type="password" placeholder="Confirm new password" value={pwForm.confirmPassword} onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })} required minLength={6} autoComplete="new-password" />
          {pwError && <Alert type="error" message={pwError} />}
          {error && !passwordMessage && <Alert type="error" message={error} />}
          {passwordMessage && <Alert type="success" message={passwordMessage} />}
          <button type="submit" className="btn-secondary w-full" disabled={loading}>
            {loading ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </div>
    </section>
  );
}
