import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import api from '../../services/api';
import MatchCard from '../../components/cards/MatchCard';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';
import EmptyState from '../../components/ui/EmptyState';

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const q = filter === 'all' ? '' : `?status=${filter}`;
    api.get(`/matches${q}`).then(({ data }) => setMatches(data.matches || [])).finally(() => setLoading(false));
  }, [filter]);

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'live', label: 'Live' },
    { id: 'scheduled', label: 'Upcoming' },
    { id: 'completed', label: 'Results' },
  ];

  return (
    <section>
      <SectionTitle
        eyebrow="Match center"
        title="Fixtures & live scores"
        subtitle="Every ball, every wicket — synced in real time."
        action={
          <Link to="/matches/new" className="btn-primary text-sm">
            <Plus className="h-4 w-4" /> New match
          </Link>
        }
      />
      <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => { setLoading(true); setFilter(t.id); }}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === t.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-emerald-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {loading ? (
        <Loader />
      ) : matches.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {matches.map((m) => (
            <MatchCard key={m._id} match={m} />
          ))}
        </div>
      ) : (
        <EmptyState title="No matches here" description="Switch filters or schedule a new fixture." />
      )}
    </section>
  );
}
