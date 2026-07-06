import { useEffect, useState, useId } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  BarChart3,
  Briefcase,
  Radio,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '../services/api';
import Loader from '../components/common/Loader';
import SectionTitle from '../components/ui/SectionTitle';
import StatCard from '../components/ui/StatCard';

const QUICK = [
  { to: '/matches', label: 'Live matches', icon: Radio, accent: 'rose' },
  { to: '/tournaments', label: 'Tournaments', icon: Trophy, accent: 'amber' },
  { to: '/teams', label: 'Teams', icon: Users, accent: 'blue' },
  { to: '/recruitment', label: 'Recruitment', icon: Briefcase, accent: 'emerald' },
];

export default function Dashboard() {
  const chartGradId = useId().replace(/:/g, '');
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (['admin', 'organizer'].includes(user?.role)) {
          const { data } = await api.get('/analytics/dashboard');
          setStats(data.stats);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const chartData = stats
    ? [
        { name: 'Users', value: stats.users },
        { name: 'Players', value: stats.players },
        { name: 'Teams', value: stats.teams },
        { name: 'Events', value: stats.tournaments },
      ]
    : [];

  return (
    <section>
      <header className="relative overflow-hidden rounded-3xl mesh-dark grid-pattern px-6 py-8 text-white sm:px-8 sm:py-10">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Control center</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl">HEY, {user?.name?.split(' ')[0]?.toUpperCase()}</h1>
        <p className="mt-2 capitalize text-slate-300">
          Signed in as <span className="font-semibold text-white">{user?.role}</span>
        </p>
        {user?.role === 'scorer' && (
          <Link to="/matches" className="btn-primary mt-6 inline-flex">
            <Swords className="h-4 w-4" /> Open scoring
          </Link>
        )}
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK.map((q) => (
          <StatCard
            key={q.to}
            icon={q.icon}
            label={q.label}
            value="→"
            accent={q.accent}
            onClick={() => navigate(q.to)}
          />
        ))}
      </div>

      {['admin', 'organizer'].includes(user?.role) && (
        <section className="mt-12">
          <SectionTitle eyebrow="Analytics" title="Platform pulse" subtitle="Growth across your cricket network." />
          {loading ? (
            <Loader />
          ) : stats ? (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard icon={Radio} label="Live now" value={stats.liveMatches} accent="rose" />
                <StatCard icon={Trophy} label="Tournaments" value={stats.tournaments} accent="amber" />
                <StatCard icon={BarChart3} label="Players" value={stats.players} accent="emerald" />
              </div>
              <article className="card mt-6 h-72">
                <p className="mb-4 text-sm font-semibold text-slate-600">Ecosystem overview</p>
                <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }} />
                    <Bar dataKey="value" fill={`url(#${chartGradId})`} radius={[8, 8, 0, 0]} />
                    <defs>
                      <linearGradient id={chartGradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </article>
            </>
          ) : null}
        </section>
      )}
    </section>
  );
}
