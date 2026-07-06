import { useEffect, useState } from 'react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

export default function CollegeLeaderboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics/colleges').then(({ data }) => setRows(data.leaderboard || [])).finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <SectionTitle eyebrow="Rankings" title="College leaderboard" subtitle="Universities ranked by wins and squad depth." />
      {loading ? (
        <Loader />
      ) : (
        <ol className="mt-6 space-y-2">
          {rows.map((r, i) => (
            <li key={r.college} className="card flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-medium"><strong>#{i + 1}</strong> {r.college}</span>
              <span className="text-sm text-emerald-700 sm:text-base">{r.wins} wins · {r.teams} teams</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
