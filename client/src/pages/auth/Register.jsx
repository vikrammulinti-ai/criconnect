import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, UserPlus } from 'lucide-react';
import { clearAuthError, registerUser } from '../../store/authSlice';
import Alert from '../../components/ui/Alert';

const ROLES = [
  { value: 'viewer', label: 'Viewer — follow & watch' },
  { value: 'player', label: 'Player — stats & profile' },
  { value: 'scorer', label: 'Scorer — live scoring' },
  { value: 'organizer', label: 'Organizer — tournaments' },
];

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'viewer', college: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(res)) navigate('/dashboard');
  };

  return (
    <section className="mx-auto max-w-lg">
      <form onSubmit={submit} className="glass-light rounded-3xl p-8 shadow-xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
          <UserPlus className="h-3.5 w-3.5" /> Join CricConnect
        </span>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">Pick a role — admin accounts are created by the platform only.</p>

        <div className="mt-8 space-y-4">
          <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required autoComplete="email" />
          <input className="input" type="password" placeholder="Password (min 6)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} autoComplete="new-password" />
          <input className="input" placeholder="College / club (optional)" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
          {error && <Alert type="error" message={error} />}
          <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
            {loading ? 'Creating account…' : <>Create account <ArrowRight className="h-4 w-4" /></>}
          </button>
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Have an account? <Link to="/login" className="font-semibold text-emerald-600">Sign in</Link>
        </p>
      </form>
    </section>
  );
}
