import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get('/notifications').then(({ data }) => setItems(data.notifications || [])).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    load();
  };

  return (
    <section className="mx-auto max-w-lg">
      <SectionTitle
        title="Notifications"
        subtitle="Applications, updates, and alerts."
        action={
          items.some((n) => !n.isRead) ? (
            <button type="button" className="btn-secondary text-sm" onClick={markAllRead}>Mark all read</button>
          ) : null
        }
      />
      {loading ? (
        <Loader />
      ) : items.length ? (
        <ul className="space-y-2">
          {items.map((n) => (
            <li key={n._id}>
              {n.link ? (
                <Link to={n.link} className={`card block hover:border-emerald-200 ${n.isRead ? 'opacity-70' : 'border-emerald-200'}`}>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-sm text-slate-600">{n.message}</p>
                </Link>
              ) : (
                <article className={`card ${n.isRead ? 'opacity-70' : 'border-emerald-200'}`}>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-sm text-slate-600">{n.message}</p>
                </article>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-slate-500">No notifications yet.</p>
      )}
    </section>
  );
}
