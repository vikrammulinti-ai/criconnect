import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

const idStr = (v) => (v && typeof v === 'object' && v._id ? v._id : v)?.toString?.() ?? '';

export default function StartMatch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [match, setMatch] = useState(null);
  const [squadA, setSquadA] = useState([]);
  const [squadB, setSquadB] = useState([]);
  const [form, setForm] = useState({
    tossWinner: '',
    tossDecision: 'bat',
    striker: '',
    nonStriker: '',
    bowler: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/matches/${id}`).then(async ({ data }) => {
      const m = data.match;
      setMatch(m);
      if (m.status === 'live') {
        navigate(`/matches/${id}/score`, { replace: true });
        return;
      }
      const teamAId = idStr(m.teamA);
      const teamBId = idStr(m.teamB);
      const [ta, tb] = await Promise.all([
        api.get(`/teams/${teamAId}`),
        api.get(`/teams/${teamBId}`),
      ]);
      setSquadA(ta.data.team?.players || []);
      setSquadB(tb.data.team?.players || []);
    }).finally(() => setLoading(false));
  }, [id, navigate]);

  const teamAId = idStr(match?.teamA);
  const teamBId = idStr(match?.teamB);
  const tossId = form.tossWinner?.toString();

  const battingFirst =
    tossId && form.tossDecision === 'bat'
      ? tossId
      : tossId
        ? tossId === teamAId
          ? teamBId
          : teamAId
        : '';

  const battingSquad = battingFirst === teamAId ? squadA : battingFirst ? squadB : squadA;
  const bowlingSquad = battingFirst === teamAId ? squadB : battingFirst ? squadA : squadB;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.striker === form.nonStriker) {
      setError('Striker and non-striker must be different players.');
      return;
    }
    try {
      await api.post(`/matches/${id}/start`, form);
      navigate(`/matches/${id}/score`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not start match');
    }
  };

  if (loading) return <Loader label="Loading fixture…" />;
  if (!match) return <p className="text-center text-slate-500">Match not found</p>;

  return (
    <section className="mx-auto max-w-xl">
      <SectionTitle
        eyebrow="Toss & lineup"
        title={`${match.teamA?.name} vs ${match.teamB?.name}`}
        subtitle="Select toss result and opening players."
      />
      <form onSubmit={submit} className="card space-y-4">
        <select className="input" value={form.tossWinner} onChange={(e) => setForm({ ...form, tossWinner: e.target.value })} required>
          <option value="">Toss won by…</option>
          <option value={teamAId}>{match.teamA.name}</option>
          <option value={teamBId}>{match.teamB.name}</option>
        </select>
        <select className="input" value={form.tossDecision} onChange={(e) => setForm({ ...form, tossDecision: e.target.value })}>
          <option value="bat">Bat first</option>
          <option value="bowl">Bowl first</option>
        </select>
        <select className="input" value={form.striker} onChange={(e) => setForm({ ...form, striker: e.target.value })} required>
          <option value="">Striker</option>
          {battingSquad.map((p) => (
            <option key={p._id} value={p._id}>{p.user?.name || 'Player'}</option>
          ))}
        </select>
        <select className="input" value={form.nonStriker} onChange={(e) => setForm({ ...form, nonStriker: e.target.value })} required>
          <option value="">Non-striker</option>
          {battingSquad.map((p) => (
            <option key={p._id} value={p._id}>{p.user?.name || 'Player'}</option>
          ))}
        </select>
        <select className="input" value={form.bowler} onChange={(e) => setForm({ ...form, bowler: e.target.value })} required>
          <option value="">Opening bowler</option>
          {bowlingSquad.map((p) => (
            <option key={p._id} value={p._id}>{p.user?.name || 'Player'}</option>
          ))}
        </select>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="btn-primary w-full">Start live scoring</button>
      </form>
    </section>
  );
}
