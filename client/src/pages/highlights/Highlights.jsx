import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, Plus } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';
import Alert from '../../components/ui/Alert';

export default function Highlights() {
  const [highlights, setHighlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', mediaUrl: '', caption: '' });
  const [notice, setNotice] = useState(null);

  const load = () => api.get('/highlights').then(({ data }) => setHighlights(data.highlights || [])).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/highlights', form);
      setForm({ title: '', mediaUrl: '', caption: '' });
      setNotice({ type: 'success', message: 'Highlight added!' });
      load();
    } catch (err) {
      setNotice({ type: 'error', message: err.response?.data?.message || 'Could not add highlight' });
    }
  };

  return (
    <section>
      <SectionTitle
        eyebrow="Media"
        title="Match highlights"
        subtitle="Share clip links from YouTube or match reels."
      />
      {notice && (
        <div className="mb-6">
          <Alert type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />
        </div>
      )}
      <form onSubmit={submit} className="card mb-8 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Add highlight</p>
        <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input className="input" placeholder="Video URL (YouTube, etc.)" value={form.mediaUrl} onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })} required />
        <textarea className="input min-h-20" placeholder="Caption" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <Plus className="h-4 w-4" /> Upload link
        </button>
      </form>
      {loading ? (
        <Loader />
      ) : highlights.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <li key={h._id} className="card-hover">
              <Film className="h-8 w-8 text-emerald-600" />
              <h3 className="mt-3 font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm text-slate-600 line-clamp-2">{h.caption}</p>
              {h.mediaUrl && (
                <a href={h.mediaUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-emerald-600 hover:underline">
                  Watch clip →
                </a>
              )}
              <p className="mt-2 text-xs text-slate-400">By {h.uploadedBy?.name || 'User'}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-slate-500">No highlights yet. Add your first clip above.</p>
      )}
      <p className="mt-8 text-center text-sm text-slate-500">
        <Link to="/feed" className="text-emerald-600 hover:underline">Back to feed</Link>
      </p>
    </section>
  );
}
