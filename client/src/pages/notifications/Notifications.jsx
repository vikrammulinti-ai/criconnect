import { useEffect, useState } from 'react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/notifications').then(({ data }) => setItems(data.notifications || [])).finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-lg">
      <h1 className="text-2xl font-bold">Notifications</h1>
      {loading ? (
        <Loader />
      ) : (
        <ul className="mt-4 space-y-2">
          {items.map((n) => (
            <li key={n._id} className={`card ${n.isRead ? 'opacity-70' : 'border-emerald-200'}`}>
              <p className="font-medium">{n.title}</p>
              <p className="text-sm text-slate-600">{n.message}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
