import { useEffect, useState } from 'react';
import { Heart, ImagePlus, Send } from 'lucide-react';
import api from '../../services/api';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';

export default function SocialFeed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => api.get('/posts').then(({ data }) => setPosts(data.posts || [])).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post('/posts', { content });
    setContent('');
    load();
  };

  const like = async (id) => {
    await api.post(`/posts/${id}/like`);
    load();
  };

  return (
    <section className="mx-auto max-w-2xl">
      <SectionTitle eyebrow="Community" title="Cricket feed" subtitle="Highlights, banter, and match-day energy." />
      <form onSubmit={create} className="card overflow-hidden p-0">
        <textarea
          className="min-h-28 w-full resize-none border-0 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-slate-400"
          placeholder="What a shot! Share the moment…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <footer className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-4 py-3">
          <button type="button" className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-emerald-600">
            <ImagePlus className="h-5 w-5" />
          </button>
          <button type="submit" className="btn-primary text-sm">
            <Send className="h-4 w-4" /> Post
          </button>
        </footer>
      </form>
      {loading ? (
        <Loader />
      ) : (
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
              <button
                type="button"
                onClick={() => like(post._id)}
                className="mt-4 flex items-center gap-2 text-sm font-semibold text-rose-500 hover:text-rose-600"
              >
                <Heart className="h-4 w-4" /> {post.likes?.length || 0}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
