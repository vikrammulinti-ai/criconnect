import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Briefcase } from 'lucide-react';
import api from '../../services/api';
import { idStr } from '../../utils/id';
import Loader from '../../components/common/Loader';
import Alert from '../../components/ui/Alert';

function RecruitmentDetailsPanel({ postId }) {
  const { user } = useSelector((s) => s.auth);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const reload = () => api.get(`/recruitment/${postId}`).then(({ data }) => setPost(data.post));

  useEffect(() => {
    let cancelled = false;
    api.get(`/recruitment/${postId}`)
      .then(({ data }) => {
        if (!cancelled) setPost(data.post);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [postId]);

  const isOwner = post && user && idStr(post.postedBy) === idStr(user._id);

  const updateStatus = async (applicationId, status) => {
    try {
      await api.put(`/recruitment/${postId}/applications`, { applicationId, status });
      setNotice({ type: 'success', message: `Application ${status}` });
      await reload();
    } catch (err) {
      setNotice({ type: 'error', message: err.response?.data?.message || 'Update failed' });
    }
  };

  if (loading) return <Loader />;
  if (!post) return <p className="text-center text-slate-500">Opening not found</p>;

  return (
    <>
      {notice && (
        <div className="mb-4">
          <Alert type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />
        </div>
      )}
      <header className="card">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase text-emerald-700">
          <Briefcase className="h-3.5 w-3.5" /> {post.roleNeeded}
        </span>
        <h1 className="mt-4 font-display text-3xl text-slate-900">{post.title}</h1>
        <p className="mt-2 text-slate-600">{post.description}</p>
        <p className="mt-4 text-sm text-slate-500">
          Posted by {post.postedBy?.name} · {post.status}
          {post.location && ` · ${post.location}`}
        </p>
      </header>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Applications ({post.applications?.length || 0})</h2>
        {!post.applications?.length ? (
          <p className="text-sm text-slate-500">No applications yet.</p>
        ) : (
          <ul className="space-y-3">
            {post.applications.map((app) => (
              <li key={app._id} className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold">{app.applicant?.name || app.playerProfile?.user?.name || 'Applicant'}</p>
                  <p className="text-sm text-slate-600">{app.message}</p>
                  <span className={`mt-1 inline-block text-xs font-semibold capitalize ${app.status === 'accepted' ? 'text-emerald-600' : app.status === 'rejected' ? 'text-red-600' : 'text-amber-600'}`}>
                    {app.status}
                  </span>
                </div>
                {isOwner && app.status === 'pending' && (
                  <div className="flex gap-2">
                    <button type="button" className="btn-primary text-xs" onClick={() => updateStatus(app._id, 'accepted')}>Accept</button>
                    <button type="button" className="btn-secondary text-xs" onClick={() => updateStatus(app._id, 'rejected')}>Reject</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function RecruitmentDetails() {
  const { id } = useParams();

  return (
    <section className="mx-auto max-w-2xl">
      <Link to="/recruitment" className="mb-6 inline-flex items-center gap-2 text-sm text-emerald-600 hover:underline">
        <ArrowLeft className="h-4 w-4" /> All openings
      </Link>
      <RecruitmentDetailsPanel key={id} postId={id} />
    </section>
  );
}
