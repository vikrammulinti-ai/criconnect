import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Newspaper, QrCode, Swords } from 'lucide-react';
import api from '../../services/api';
import { getSocket, joinMatchRoom } from '../../socket/socket';
import ScoreBoard from '../../components/scoring/ScoreBoard';
import CommentaryBox from '../../components/scoring/CommentaryBox';
import Loader from '../../components/common/Loader';

export default function MatchDetails() {
  const { id } = useParams();
  const { user } = useSelector((s) => s.auth);
  const [match, setMatch] = useState(null);
  const [commentary, setCommentary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [{ data: m }, { data: c }] = await Promise.all([
        api.get(`/matches/${id}`),
        api.get(`/scoring/${id}/commentary`),
      ]);
      setMatch(m.match);
      setCommentary(c.commentary || []);
      setLoading(false);
    };
    load();
    joinMatchRoom(id);
    const socket = getSocket();
    if (!socket.connected) socket.connect();
    socket.on('score:update', ({ match: updated, ball }) => {
      setMatch(updated);
      if (ball?.commentary) setCommentary((prev) => [{ id: ball._id, text: ball.commentary }, ...prev]);
    });
    socket.on('match:complete', ({ match: updated }) => setMatch(updated));
    return () => {
      socket.off('score:update');
      socket.off('match:complete');
    };
  }, [id]);

  if (loading) return <Loader label="Loading match center…" />;
  if (!match) return <p className="text-center text-slate-500">Match not found</p>;

  const canScore = ['admin', 'organizer', 'scorer'].includes(user?.role);

  return (
    <section className="space-y-8">
      <ScoreBoard match={match} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CommentaryBox items={commentary} />
        </div>
        <aside className="space-y-4">
          {match.aiSummary && (
            <article className="overflow-hidden rounded-2xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-white p-6">
              <header className="flex items-center gap-2 text-amber-800">
                <Newspaper className="h-5 w-5" />
                <h3 className="font-semibold">AI match summary</h3>
              </header>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{match.aiSummary}</p>
            </article>
          )}
          {match.qrCode && (
            <article className="card text-center">
              <QrCode className="mx-auto h-8 w-8 text-emerald-600" />
              <img src={match.qrCode} alt="Match QR" className="mx-auto mt-4 h-28 w-28 rounded-xl border" />
              <p className="mt-3 text-xs text-slate-500">Scan for check-in</p>
            </article>
          )}
          {canScore && match.status === 'scheduled' && (
            <Link to={`/matches/${id}/start`} className="btn-primary flex w-full justify-center py-3">
              <Swords className="h-4 w-4" /> Start match
            </Link>
          )}
          {canScore && match.status === 'live' && (
            <Link to={`/matches/${id}/score`} className="btn-primary flex w-full justify-center py-3">
              <Swords className="h-4 w-4" /> Scoring panel
            </Link>
          )}
        </aside>
      </div>
    </section>
  );
}
