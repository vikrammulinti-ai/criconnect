import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ScoreBoard from '../../components/scoring/ScoreBoard';
import BallControls from '../../components/scoring/BallControls';
import CommentaryBox from '../../components/scoring/CommentaryBox';
import Loader from '../../components/common/Loader';

export default function LiveScoring() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [match, setMatch] = useState(null);
  const [commentary, setCommentary] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    const { data } = await api.get(`/scoring/${id}/scorecard`);
    setMatch(data.match);
    setCommentary((data.balls || []).reverse().map((b) => ({ id: b._id, text: b.commentary })));
  };

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [id]);

  const recordBall = async (payload) => {
    const { data } = await api.post(`/scoring/${id}/ball`, payload);
    setMatch(data.match);
    setCommentary((prev) => [{ id: data.ball._id, text: data.commentary }, ...prev]);
  };

  const endInnings = async () => {
    await api.post(`/scoring/${id}/end-innings`);
    await refresh();
  };

  const complete = async () => {
    await api.post(`/scoring/${id}/complete`);
    navigate(`/matches/${id}`);
  };

  if (loading) return <Loader />;

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <ScoreBoard match={match} />
        <BallControls onBall={recordBall} disabled={match?.status !== 'live'} />
        <div className="flex gap-2">
          <button type="button" className="btn-secondary" onClick={endInnings}>End innings</button>
          <button type="button" className="btn-primary" onClick={complete}>Complete match</button>
        </div>
      </div>
      <CommentaryBox items={commentary} />
    </section>
  );
}
