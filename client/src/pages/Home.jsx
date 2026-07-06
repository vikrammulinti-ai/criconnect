import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Gavel,
  Radio,
  Shield,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import api from '../services/api';
import MatchCard from '../components/cards/MatchCard';
import Loader from '../components/common/Loader';
import SectionTitle from '../components/ui/SectionTitle';
import EmptyState from '../components/ui/EmptyState';

const FEATURES = [
  { icon: Radio, title: 'Ball-by-ball live', desc: 'Socket-powered scoring with commentary that feels like Cricbuzz.' },
  { icon: BarChart3, title: 'Auto stats engine', desc: 'Strike rate, NRR, orange & purple cap — calculated when the match ends.' },
  { icon: Gavel, title: 'IPL-style auctions', desc: 'Virtual purse, live bids, and squad building for college leagues.' },
  { icon: Users, title: 'Recruitment hub', desc: 'Organizers post roles; players apply with one tap.' },
];

const STATS = [
  { value: '10K+', label: 'Balls scored' },
  { value: '500+', label: 'Teams' },
  { value: '120+', label: 'Tournaments' },
  { value: 'Live', label: 'Real-time sync' },
];

export default function Home() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/matches?status=live').then(({ data }) => setMatches(data.matches || [])).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="relative -mx-4 overflow-hidden rounded-3xl mesh-dark grid-pattern px-6 py-16 text-white sm:-mx-6 lg:-mx-8 lg:px-12 lg:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-4xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-300">
            <Zap className="h-3.5 w-3.5" /> Your complete cricket ecosystem
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
            EVERY MATCH.
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
              EVERY STAT. LIVE.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Run college tournaments, score gully games, recruit players, and build a cricket community — one premium platform.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to="/register" className="btn-primary shine px-8 py-3 text-base text-center">
              Start scoring <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/matches" className="btn-ghost-light px-8 py-3 text-base text-center">Watch live</Link>
            <Link to="/tournaments" className="btn-ghost-light px-8 py-3 text-base text-center">Explore leagues</Link>
          </div>
        </div>

        <div className="relative mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-4 py-5 text-center">
              <p className="font-display text-3xl text-white">{s.value}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionTitle
          eyebrow="On air now"
          title="Live matches"
          subtitle="Follow ball-by-ball updates in real time — no refresh needed."
          action={
            <Link to="/matches" className="btn-secondary text-sm">
              All matches <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        {loading ? (
          <Loader label="Fetching live scores…" />
        ) : matches.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {matches.map((m) => (
              <MatchCard key={m._id} match={m} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Trophy}
            title="No live matches right now"
            description="Create a tournament, schedule a fixture, and start scoring — your crowd will see updates instantly."
            action={<Link to="/register" className="btn-primary">Create your league</Link>}
          />
        )}
      </section>

      <section className="mt-20 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm lg:p-12">
        <SectionTitle eyebrow="Platform" title="Built for real cricket communities" subtitle="From scorers to organizers — every role gets a polished experience." />
        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <article key={f.title} className="card-hover group flex gap-4 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/20 transition group-hover:scale-110">
                <f.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <article className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950 p-8 text-white lg:p-10">
          <Shield className="h-10 w-10 text-emerald-400" />
          <h3 className="mt-4 font-display text-3xl">Verified players & coaches</h3>
          <p className="mt-3 text-slate-300">Trust badges for college players, coaches, and organizers — recruitment with confidence.</p>
          <Link to="/players" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white">
            Browse talent <ArrowRight className="h-4 w-4" />
          </Link>
        </article>
        <article className="relative overflow-hidden rounded-3xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-white p-8 lg:p-10">
          <Trophy className="h-10 w-10 text-amber-500" />
          <h3 className="mt-4 font-display text-3xl text-slate-900">College leaderboard</h3>
          <p className="mt-3 text-slate-600">Rank universities by wins, titles, and squad depth across your network.</p>
          <Link to="/colleges" className="btn-primary mt-6">View rankings</Link>
        </article>
      </section>

      <section className="mt-16 mesh-dark grid-pattern overflow-hidden rounded-3xl px-8 py-14 text-center text-white">
        <h2 className="font-display text-4xl md:text-5xl">READY TO HOST YOUR LEAGUE?</h2>
        <p className="mx-auto mt-4 max-w-lg text-slate-300">Join organizers already using CricConnect for scoring, stats, and community.</p>
        <Link to="/register" className="btn-primary mt-8 inline-flex px-10 py-3 text-base">
          Get started free
        </Link>
      </section>
    </>
  );
}
