import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function Unauthorized() {
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);

  return (
    <section className="mx-auto max-w-lg py-16 text-center">
      <ShieldAlert className="mx-auto h-14 w-14 text-amber-500" />
      <h1 className="mt-6 font-display text-4xl text-slate-900">ACCESS DENIED</h1>
      <p className="mt-4 text-slate-600">
        Your account role <span className="font-semibold capitalize text-emerald-700">{user?.role}</span> does not
        have permission to view this page.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
          Go back
        </button>
        <Link to="/dashboard" className="btn-primary">
          Open dashboard
        </Link>
      </div>
    </section>
  );
}
