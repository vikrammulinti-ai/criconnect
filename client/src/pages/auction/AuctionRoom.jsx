import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

export default function AuctionRoom() {
  const { id } = useParams();
  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/auctions/${id}`).then(({ data }) => setAuction(data.auction)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!auction) return <p>Auction not found</p>;

  return (
    <section>
      <h1 className="text-2xl font-bold">{auction.name}</h1>
      <p className="text-slate-600 capitalize">Status: {auction.status}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {auction.lots?.map((lot, i) => (
          <article key={lot.player?._id || i} className="card">
            <p className="font-semibold">{lot.player?.user?.name || 'Player'}</p>
            <p className="text-sm">Base ₹{lot.basePrice} · Current ₹{lot.currentBid}</p>
            <p className="mt-2 text-xs uppercase text-slate-500">{lot.status}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
