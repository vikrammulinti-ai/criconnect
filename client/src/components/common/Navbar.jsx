import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, Menu, Trophy, User, X, Zap } from 'lucide-react';
import api from '../../services/api';
import { logout } from '../../store/authSlice';

const NAV = [
  { to: '/matches', label: 'Matches' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/teams', label: 'Teams' },
  { to: '/players', label: 'Players' },
  { to: '/feed', label: 'Feed' },
  { to: '/recruitment', label: 'Recruit' },
  { to: '/colleges', label: 'Colleges' },
];

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user?.token) return;
    let cancelled = false;
    api.get('/notifications/unread-count')
      .then(({ data }) => {
        if (!cancelled) setUnread(data.count || 0);
      })
      .catch(() => {
        if (!cancelled) setUnread(0);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.token]);

  const displayUnread = user?.token ? unread : 0;

  const linkClass = ({ isActive }) =>
    `relative px-1 py-2 text-sm font-medium transition ${
      isActive
        ? 'text-emerald-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-emerald-500'
        : 'text-slate-600 hover:text-emerald-700'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 shadow-sm shadow-slate-200/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/30 transition group-hover:scale-105">
            <Trophy className="h-5 w-5" />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block font-display text-xl leading-none tracking-wide text-slate-900 sm:text-2xl">CricConnect</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-600">Live Cricket</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <Link to="/profile" className="hidden rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-emerald-600 sm:flex" title="My profile">
                <User className="h-5 w-5" />
              </Link>
              <Link to="/notifications" className="relative hidden rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-emerald-600 sm:flex">
                <Bell className="h-5 w-5" />
                {displayUnread > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {displayUnread > 9 ? '9+' : displayUnread}
                  </span>
                )}
              </Link>
              <Link to="/dashboard" className="btn-primary hidden text-sm sm:inline-flex">
                <Zap className="h-4 w-4" /> Dashboard
              </Link>
              <button type="button" onClick={() => dispatch(logout())} className="btn-secondary hidden text-sm sm:inline-flex">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary hidden text-sm sm:inline-flex">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Get started</Link>
            </>
          )}
          <button type="button" className="rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            {user && (
              <>
                <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>Dashboard</NavLink>
                <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>Profile</NavLink>
                <NavLink to="/notifications" className={linkClass} onClick={() => setOpen(false)}>Notifications {displayUnread > 0 && `(${displayUnread})`}</NavLink>
                <button type="button" className="mt-2 text-left text-sm font-medium text-slate-600" onClick={() => dispatch(logout())}>
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
