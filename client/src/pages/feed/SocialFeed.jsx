import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, MessageCircle, Send } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

function SocialFeedList({ tab, refreshKey, commentDraft, setCommentDraft }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const endpoint = tab === 'following' ? '/posts/feed' : '/posts';
    api.get(endpoint)
      .then(({ data }) => {
        if (!cancelled) setPosts(data.posts || []);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [tab, refreshKey]);

  const like = async (id) => {
    await api.post(`/posts/${id}/like`);
    const endpoint = tab === 'following' ? '/posts/feed' : '/posts';
    const { data } = await api.get(endpoint);
    setPosts(data.posts || []);
  };

  const comment = async (postId) => {
    const text = commentDraft[postId];
    if (!text?.trim()) return;
    await api.post(`/posts/${postId}/comment`, { text });
    setCommentDraft((d) => ({ ...d, [postId]: '' }));
    const endpoint = tab === 'following' ? '/posts/feed' : '/posts';
    const { data } = await api.get(endpoint);
    setPosts(data.posts || []);
  };

  if (loading) return <Loader />;

  if (!posts.length) {
    return (
      <p className="mt-8 text-center text-slate-500">
        {tab === 'following' ? 'Follow players and teams to see their posts here.' : 'No posts yet — be the first!'}
      </p>
    );
  }

  return (
    <ul className="mt-8 space-y-4">
      {posts.map((post) => (
        <li key={post._id} className="card">
          <header className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-bold text-white">
              {post.author?.name?.[0]}
            </span>
            <span>
              <p className="font-semibold">{post.author?.name}</p>
              <p className="text-xs capitalize text-slate-500">{post.author?.role}</p>
            </span>
          </header>
          <p className="mt-4 leading-relaxed text-slate-700">{post.content}</p>
          <div className="mt-4 flex gap-4">
            <button type="button" onClick={() => like(post._id)} className="flex items-center gap-2 text-sm font-semibold text-rose-500 hover:text-rose-600">
              <Heart className="h-4 w-4" /> {post.likes?.length || 0}
            </button>
            <span className="flex items-center gap-2 text-sm text-slate-500">
              <MessageCircle className="h-4 w-4" /> {post.comments?.length || 0}
            </span>
          </div>
          {post.comments?.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
              {post.comments.map((c, i) => (
                <li key={c._id || i} className="text-sm">
                  <span className="font-semibold text-slate-800">{c.user?.name || 'User'}: </span>
                  <span className="text-slate-600">{c.text}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3 flex gap-2">
            <input
              className="input flex-1 py-2 text-sm"
              placeholder="Write a comment…"
              value={commentDraft[post._id] || ''}
              onChange={(e) => setCommentDraft((d) => ({ ...d, [post._id]: e.target.value }))}
            />
            <button type="button" className="btn-secondary text-sm" onClick={() => comment(post._id)}>Reply</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function SocialFeed() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') === 'following' ? 'following' : 'all';
  const [content, setContent] = useState('');
  const [commentDraft, setCommentDraft] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);

  const create = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    await api.post('/posts', { content });
    setContent('');
    setRefreshKey((k) => k + 1);
  };

  return (
    <section className="mx-auto max-w-2xl">
      <SectionTitle eyebrow="Community" title="Cricket feed" subtitle="Highlights, banter, and match-day energy." />
      <div className="mb-6 flex gap-2">
        <Link to="/feed" className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === 'all' ? 'bg-emerald-600 text-white' : 'bg-white ring-1 ring-slate-200'}`}>
          Everyone
        </Link>
        <Link to="/feed?tab=following" className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === 'following' ? 'bg-emerald-600 text-white' : 'bg-white ring-1 ring-slate-200'}`}>
          Following
        </Link>
        <Link to="/highlights" className="btn-secondary ml-auto text-sm">Highlights</Link>
      </div>
      <form onSubmit={create} className="card overflow-hidden p-0">
        <textarea
          className="min-h-28 w-full resize-none border-0 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-slate-400"
          placeholder="What a shot! Share the moment…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <footer className="flex items-center justify-end border-t border-slate-100 bg-slate-50/80 px-4 py-3">
          <button type="submit" className="btn-primary text-sm">
            <Send className="h-4 w-4" /> Post
          </button>
        </footer>
      </form>
      <SocialFeedList
        key={tab}
        tab={tab}
        refreshKey={refreshKey}
        commentDraft={commentDraft}
        setCommentDraft={setCommentDraft}
      />
    </section>
  );
}
