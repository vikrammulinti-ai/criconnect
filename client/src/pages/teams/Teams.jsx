import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';
import TeamAvatar from '../../components/ui/TeamAvatar';
import EmptyState from '../../components/ui/EmptyState';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/teams').then(({ data }) => setTeams(data.teams || [])).finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <SectionTitle
        eyebrow="Squads"
        title="Teams"
        subtitle="Logos, jersey colors, and win records — your club identity."
        action={<Link to="/teams/new" className="btn-primary text-sm"><Plus className="h-4 w-4" /> Create team</Link>}
      />
      {loading ? (
        <Loader />
      ) : teams.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((t) => (
            <Link
              key={t._id}
              to={`/teams/${t._id}`}
              className="card-hover group relative overflow-hidden p-6"
            >
              <span
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl"
                style={{ backgroundColor: t.jerseyColor || '#10b981' }}
              />
              <div className="relative flex items-start gap-4">
                <TeamAvatar name={t.name} color={t.jerseyColor} size="lg" />
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700">{t.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{t.college || 'Independent club'}</p>
                  <div className="mt-4 flex gap-4 text-xs font-semibold">
                    <span className="text-emerald-600">{t.record?.wins ?? 0}W</span>
                    <span className="text-slate-400">{t.record?.losses ?? 0}L</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No teams yet" description="Create your first squad and add players." />
      )}
    </section>
  );
}
