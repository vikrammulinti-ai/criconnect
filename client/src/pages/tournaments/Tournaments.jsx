import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Plus } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

export default function Tournaments() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tournaments').then(({ data }) => setItems(data.tournaments || [])).finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <SectionTitle
        eyebrow="Leagues"
        title="Tournaments"
        subtitle="T20, T10, points tables, and IPL-style caps."
        action={<Link to="/tournaments/new" className="btn-primary text-sm"><Plus className="h-4 w-4" /> Host league</Link>}
      />
      {loading ? (
        <Loader />
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {items.map((t) => (
            <li key={t._id}>
              <Link to={`/tournaments/${t._id}`} className="card-hover group block overflow-hidden p-0">
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 px-6 py-4 text-white">
                  <span className="badge-gold bg-white/20 text-white ring-white/30">{t.format}</span>
                  <h3 className="mt-2 font-display text-3xl tracking-wide">{t.name}</h3>
                </div>
                <footer className="flex items-center justify-between p-6">
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar className="h-4 w-4" />
                    {t.venue || 'Venue TBC'}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">
                    {t.status}
                  </span>
                </footer>
                <p className="border-t border-slate-100 px-6 pb-5 text-sm text-slate-500">
                  {t.teams?.length || 0} teams registered
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
