import mongoose from 'mongoose';

const playerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    age: Number,
    location: String,
    playingRole: {
      type: String,
      enum: ['batsman', 'bowler', 'all-rounder', 'wicket-keeper'],
      default: 'batsman',
    },
    battingStyle: { type: String, enum: ['right', 'left'], default: 'right' },
    bowlingStyle: String,
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
    career: {
      matches: { type: Number, default: 0 },
      innings: { type: Number, default: 0 },
      runs: { type: Number, default: 0 },
      ballsFaced: { type: Number, default: 0 },
      notOuts: { type: Number, default: 0 },
      highestScore: { type: Number, default: 0 },
      hundreds: { type: Number, default: 0 },
      fifties: { type: Number, default: 0 },
      wickets: { type: Number, default: 0 },
      ballsBowled: { type: Number, default: 0 },
      runsConceded: { type: Number, default: 0 },
      bestBowling: String,
      catches: { type: Number, default: 0 },
      mvpAwards: { type: Number, default: 0 },
    },
    auctionBasePrice: { type: Number, default: 1000 },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

playerProfileSchema.virtual('battingAverage').get(function battingAverage() {
  const dismissals = this.career.innings - this.career.notOuts;
  if (!dismissals) return this.career.runs || 0;
  return Number((this.career.runs / dismissals).toFixed(2));
});

playerProfileSchema.virtual('strikeRate').get(function strikeRate() {
  if (!this.career.ballsFaced) return 0;
  return Number(((this.career.runs / this.career.ballsFaced) * 100).toFixed(2));
});

playerProfileSchema.virtual('economy').get(function economy() {
  if (!this.career.ballsBowled) return 0;
  const overs = this.career.ballsBowled / 6;
  return Number((this.career.runsConceded / overs).toFixed(2));
});

playerProfileSchema.set('toJSON', { virtuals: true });
playerProfileSchema.set('toObject', { virtuals: true });

export default mongoose.model('PlayerProfile', playerProfileSchema);
