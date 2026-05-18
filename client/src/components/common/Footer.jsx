import { Link } from 'react-router-dom';
import { Globe, Share2, Trophy, Video } from 'lucide-react';

const LINKS = {
  Platform: [
    { to: '/matches', label: 'Live matches' },
    { to: '/tournaments', label: 'Tournaments' },
    { to: '/players', label: 'Leaderboard' },
    { to: '/colleges', label: 'Colleges' },
  ],
  Community: [
    { to: '/feed', label: 'Social feed' },
    { to: '/recruitment', label: 'Recruitment' },
    { to: '/register', label: 'Join free' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-[#0a1628] text-slate-300">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <Trophy className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl text-white">CricConnect</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              The cricket operating system for colleges, gully tournaments, and local leagues.
            </p>
            <div className="mt-6 flex gap-3">
              {[Share2, Globe, Video].map((Icon, i) => (
                <a key={i} href="#" className="rounded-lg bg-white/5 p-2.5 transition hover:bg-emerald-500/20 hover:text-emerald-300">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">{title}</p>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-slate-400 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} CricConnect. Built for cricket communities.</p>
          <p className="text-emerald-500/80">Live scoring · Stats · Auctions · Social</p>
        </div>
      </div>
    </footer>
  );
}
