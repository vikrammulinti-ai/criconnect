import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Lock, Mail, Trophy } from 'lucide-react';
import { clearAuthError, loginUser } from '../../store/authSlice';
import Alert from '../../components/ui/Alert';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [searchParams] = useSearchParams();
  const sessionExpired = searchParams.get('session') === 'expired';
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(res)) navigate('/dashboard');
  };

  return (
    <div className="grid min-h-[calc(100vh-12rem)] gap-8 lg:grid-cols-2 lg:gap-0">
      <aside className="relative hidden overflow-hidden rounded-3xl mesh-dark grid-pattern p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <Trophy className="h-12 w-12 text-emerald-400" />
          <h1 className="mt-8 font-display text-5xl leading-none">WELCOME BACK</h1>
          <p className="mt-4 max-w-sm text-slate-300">Score matches, manage tournaments, and follow your cricket world.</p>
        </div>
        <p className="text-xs text-slate-500">Demo: organizer@criconnect.com / demo123</p>
      </aside>

      <div className="flex items-center justify-center px-4 lg:pl-12">
        <form onSubmit={submit} className="glass-light w-full max-w-md rounded-3xl p-6 shadow-xl sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">Sign in</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">Enter your account</h2>
          <p className="mt-1 text-sm text-slate-500">Use your registered email and password.</p>
          <p className="mt-3 rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-600 lg:hidden">
            Demo: organizer@criconnect.com / demo123
          </p>

          {sessionExpired && (
            <div className="mt-4">
              <Alert type="info" message="Your session expired. Please sign in again." />
            </div>
          )}

          <div className="mt-8 space-y-5">
            <label className="block">
              <span className="label">Email address</span>
              <span className="relative mt-1 flex">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-10"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@college.edu"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </span>
            </label>
            <label className="block">
              <span className="label">Password</span>
              <span className="relative mt-1 flex">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-10"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </span>
            </label>
            {error && <Alert type="error" message={error} />}
            <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
              {loading ? 'Signing in…' : <>Continue <ArrowRight className="h-4 w-4" /></>}
            </button>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            New here? <Link to="/register" className="font-semibold text-emerald-600 hover:underline">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
