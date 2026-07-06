import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-lg py-20 text-center">
      <p className="font-display text-8xl text-emerald-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">This route does not exist on CricConnect.</p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        <Home className="h-4 w-4" /> Back home
      </Link>
    </section>
  );
}
