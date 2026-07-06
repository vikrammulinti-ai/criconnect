import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Briefcase, MapPin } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';
import Alert from '../../components/ui/Alert';

export default function Recruitment() {
  const { user } = useSelector((s) => s.auth);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    api.get('/recruitment').then(({ data }) => setPosts(data.posts || [])).finally(() => setLoading(false));
  }, []);

  const apply = async (postId) => {
    if (!user?.token) {
      setNotice({ type: 'error', message: 'Sign in to apply for openings.' });
      return;
    }
    if (user.role === 'viewer') {
      setNotice({ type: 'error', message: 'Register as a player to apply. Viewers can browse only.' });
      return;
    }
    try {
      await api.post(`/recruitment/${postId}/apply`, { message: 'Interested — available for trial.' });
      setNotice({ type: 'success', message: 'Application sent!' });
    } catch (err) {
      setNotice({
        type: 'error',
        message: err.response?.data?.message || 'Could not apply. Sign in as a player or try again.',
      });
    }
  };

  return (
    <section>
      <SectionTitle
        eyebrow="Talent"
        title="Recruitment marketplace"
        subtitle="Fast bowlers, keepers, coaches — apply in one tap."
        action={<Link to="/recruitment/new" className="btn-primary text-sm">Post opening</Link>}
      />
      {notice && (
        <div className="mb-6">
          <Alert type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />
        </div>
      )}
      {loading ? (
        <Loader />
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {posts.map((p) => (
            <li key={p._id} className="card-hover flex flex-col p-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Briefcase className="h-3.5 w-3.5" /> {p.roleNeeded}
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
              <Link to={`/recruitment/${p._id}`} className="mt-2 text-sm font-semibold text-emerald-600 hover:underline">
                View details →
              </Link>
              {p.location && (
                <p className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" /> {p.location}
                </p>
              )}
              <button type="button" className="btn-primary mt-6 w-full sm:w-auto" onClick={() => apply(p._id)}>
                Apply now
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
