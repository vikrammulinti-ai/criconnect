import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import api from '../../services/api';

export default function FollowButton({ type, targetId, className = 'btn-secondary text-sm' }) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const follow = async () => {
    setLoading(true);
    try {
      await api.post(`/follow/${type}/${targetId}`);
      setDone(true);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Following</span>;
  }

  return (
    <button type="button" className={className} onClick={follow} disabled={loading}>
      <UserPlus className="h-4 w-4" /> {loading ? '…' : 'Follow'}
    </button>
  );
}
