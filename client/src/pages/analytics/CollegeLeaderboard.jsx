import { useEffect, useState } from 'react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

export default function CollegeLeaderboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics/colleges').then(({ data }) => setRows(data.leaderboard || [])).finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-bold">College leaderboard</h1>
      {loading ? (
        <Loader />
      ) : (
        <ol className="mt-6 space-y-2">
          {rows.map((r, i) => (
            <li key={r.college} className="card flex justify-between">
              <span><strong>#{i + 1}</strong> {r.college}</span>
              <span className="text-emerald-700">{r.wins} wins · {r.teams} teams</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
