import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Gavel } from 'lucide-react';
import api from '../../services/api';
import { idStr } from '../../utils/id';
import Loader from '../../components/common/Loader';
import SectionTitle from '../../components/ui/SectionTitle';
import Alert from '../../components/ui/Alert';
import { getSocket } from '../../socket/socket';

function AuctionRoomPanel({ tournamentId }) {
  const { user } = useSelector((s) => s.auth);
  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bidForm, setBidForm] = useState({ lotIndex: 0, teamId: '', amount: '' });

  useEffect(() => {
    let cancelled = false;
    api.get(`/auctions/tournament/${tournamentId}`)
      .then(({ data }) => {
        if (!cancelled) {
          setAuction(data.auction);
          setError('');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAuction(null);
          setError('No auction yet. Organizers can start one from the tournament page.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [tournamentId]);

  useEffect(() => {
    if (!auction?._id) return undefined;
    const socket = getSocket();
    if (!socket.connected) socket.connect();
    socket.emit('join:auction', auction._id);
    const onBid = ({ auction: updated }) => {
      if (updated) setAuction(updated);
    };
    socket.on('auction:bid', onBid);
    return () => {
      socket.off('auction:bid', onBid);
      socket.emit('leave:auction', auction._id);
    };
  }, [auction?._id]);

  const placeBid = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(`/auctions/${auction._id}/bid`, {
        lotIndex: Number(bidForm.lotIndex),
        teamId: bidForm.teamId,
        amount: Number(bidForm.amount),
      });
      setAuction(data.auction);
      setBidForm((f) => ({ ...f, amount: '' }));
    } catch (err) {
      setError(err.response?.data?.message || 'Bid failed');
    }
  };

  const sellLot = async (lotIndex) => {
    const lot = auction.lots[lotIndex];
    const lastBid = lot.bidHistory?.[lot.bidHistory.length - 1];
    if (!lastBid) return;
    const { data } = await api.post(`/auctions/${auction._id}/sell`, {
      lotIndex,
      teamId: lastBid.team?._id || lastBid.team,
    });
    setAuction(data.auction);
  };

  const canManage = ['admin', 'organizer'].includes(user?.role);

  if (loading) return <Loader />;

  return (
    <section>
      <Link to={`/tournaments/${tournamentId}`} className="mb-4 inline-flex items-center gap-2 text-sm text-emerald-600 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Tournament
      </Link>
      {error && !auction && <Alert type="info" message={error} />}
      {auction && (
        <>
          <SectionTitle eyebrow="Auction" title={auction.name} subtitle={`Status: ${auction.status}`} />
          {error && <div className="mb-4"><Alert type="error" message={error} onDismiss={() => setError('')} /></div>}

          <div className="mb-8 grid gap-3 sm:grid-cols-2">
            {auction.teamPurses?.map((p) => (
              <article key={idStr(p.team)} className="card py-4">
                <p className="font-semibold">{p.team?.name || 'Team'}</p>
                <p className="text-sm text-slate-600">
                  Remaining ₹{(p.purse - p.spent).toLocaleString()} / ₹{p.purse?.toLocaleString()}
                </p>
              </article>
            ))}
          </div>

          {canManage && (
            <form onSubmit={placeBid} className="card mb-8 grid gap-3 sm:grid-cols-4">
              <p className="sm:col-span-4 text-xs font-bold uppercase tracking-widest text-slate-500">Place bid (organizer)</p>
              <select className="input" value={bidForm.lotIndex} onChange={(e) => setBidForm({ ...bidForm, lotIndex: e.target.value })}>
                {auction.lots?.map((lot, i) => (
                  <option key={i} value={i}>{lot.player?.user?.name || `Lot ${i + 1}`}</option>
                ))}
              </select>
              <select className="input" value={bidForm.teamId} onChange={(e) => setBidForm({ ...bidForm, teamId: e.target.value })} required>
                <option value="">Team</option>
                {auction.teamPurses?.map((p) => (
                  <option key={idStr(p.team)} value={idStr(p.team)}>{p.team?.name}</option>
                ))}
              </select>
              <input className="input" type="number" placeholder="Amount ₹" value={bidForm.amount} onChange={(e) => setBidForm({ ...bidForm, amount: e.target.value })} required />
              <button type="submit" className="btn-primary">
                <Gavel className="h-4 w-4" /> Bid
              </button>
            </form>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {auction.lots?.map((lot, i) => (
              <article key={lot.player?._id || i} className="card">
                <p className="font-semibold">{lot.player?.user?.name || 'Player'}</p>
                <p className="text-sm">Base ₹{lot.basePrice} · Current ₹{lot.currentBid}</p>
                <p className="mt-2 text-xs font-semibold uppercase text-slate-500">{lot.status}</p>
                {canManage && lot.status !== 'sold' && lot.currentBid > 0 && (
                  <button type="button" className="btn-secondary mt-3 text-xs" onClick={() => sellLot(i)}>
                    Hammer down — SOLD
                  </button>
                )}
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default function AuctionRoom() {
  const { id: tournamentId } = useParams();
  return <AuctionRoomPanel key={tournamentId} tournamentId={tournamentId} />;
}
