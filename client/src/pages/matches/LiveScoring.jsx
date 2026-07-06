import { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ScoreBoard from '../../components/scoring/ScoreBoard';
import BallControls from '../../components/scoring/BallControls';
import CommentaryBox from '../../components/scoring/CommentaryBox';
import Loader from '../../components/common/Loader';

function LiveScoringPanel({ matchId }) {
  const navigate = useNavigate();
  const [match, setMatch] = useState(null);
  const [commentary, setCommentary] = useState([]);
  const [loading, setLoading] = useState(true);

  const applyScorecard = useCallback((data) => {
    setMatch(data.match);
    setCommentary((data.balls || []).reverse().map((b) => ({ id: b._id, text: b.commentary })));
  }, []);

  const refresh = useCallback(async () => {
    const { data } = await api.get(`/scoring/${matchId}/scorecard`);
    applyScorecard(data);
  }, [matchId, applyScorecard]);

  useEffect(() => {
    let cancelled = false;
    api
      .get(`/scoring/${matchId}/scorecard`)
      .then(({ data }) => {
        if (!cancelled) applyScorecard(data);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [matchId, applyScorecard]);

  const recordBall = async (payload) => {
    const { data } = await api.post(`/scoring/${matchId}/ball`, payload);
    setMatch(data.match);
    setCommentary((prev) => [{ id: data.ball._id, text: data.commentary }, ...prev]);
  };

  const endInnings = async () => {
    await api.post(`/scoring/${matchId}/end-innings`);
    await refresh();
  };

  const complete = async () => {
    await api.post(`/scoring/${matchId}/complete`);
    navigate(`/matches/${matchId}`);
  };

  const undoLast = async () => {
    const { data } = await api.put(`/scoring/${matchId}/undo`);
    setMatch(data.match);
    await refresh();
  };

  if (loading) return <Loader />;

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <ScoreBoard match={match} />
        <BallControls onBall={recordBall} disabled={match?.status !== 'live'} />
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button type="button" className="btn-secondary flex-1" onClick={undoLast} disabled={match?.status !== 'live'}>
            Undo last ball
          </button>
          <button type="button" className="btn-secondary flex-1" onClick={endInnings}>
            End innings
          </button>
          <button type="button" className="btn-primary flex-1" onClick={complete}>
            Complete match
          </button>
        </div>
      </div>
      <CommentaryBox items={commentary} />
    </section>
  );
}

export default function LiveScoring() {
  const { id } = useParams();
  return <LiveScoringPanel key={id} matchId={id} />;
}
