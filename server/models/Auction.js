import mongoose from 'mongoose';

const auctionSchema = new mongoose.Schema(
  {
    tournament: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament', required: true },
    name: { type: String, required: true },
    status: { type: String, enum: ['draft', 'live', 'completed'], default: 'draft' },
    teamPurses: [
      {
        team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
        purse: { type: Number, default: 100000 },
        spent: { type: Number, default: 0 },
        playersWon: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' }],
      },
    ],
    lots: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
        basePrice: { type: Number, default: 1000 },
        currentBid: { type: Number, default: 0 },
        soldTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
        status: { type: String, enum: ['pending', 'live', 'sold', 'unsold'], default: 'pending' },
        bidHistory: [
          {
            team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
            amount: Number,
            at: { type: Date, default: Date.now },
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Auction', auctionSchema);
