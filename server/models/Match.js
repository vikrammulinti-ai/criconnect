import mongoose from 'mongoose';

const batterSchema = new mongoose.Schema(
  {
    player: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    runs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    fours: { type: Number, default: 0 },
    sixes: { type: Number, default: 0 },
    isOut: { type: Boolean, default: false },
    dismissal: String,
  },
  { _id: false }
);

const bowlerSchema = new mongoose.Schema(
  {
    player: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    overs: { type: Number, default: 0 },
    maidens: { type: Number, default: 0 },
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    wides: { type: Number, default: 0 },
    noBalls: { type: Number, default: 0 },
  },
  { _id: false }
);

const inningsSchema = new mongoose.Schema(
  {
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    extras: {
      wides: { type: Number, default: 0 },
      noBalls: { type: Number, default: 0 },
      byes: { type: Number, default: 0 },
      legByes: { type: Number, default: 0 },
    },
    batters: [batterSchema],
    bowlers: [bowlerSchema],
    isCompleted: { type: Boolean, default: false },
  },
  { _id: false }
);

const matchSchema = new mongoose.Schema(
  {
    tournament: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament' },
    teamA: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    teamB: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    venue: String,
    scheduledAt: Date,
    oversLimit: { type: Number, default: 20 },
    tossWinner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    tossDecision: { type: String, enum: ['bat', 'bowl'] },
    status: {
      type: String,
      enum: ['scheduled', 'live', 'innings_break', 'completed', 'abandoned'],
      default: 'scheduled',
    },
    scorer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    innings: [inningsSchema],
    currentInningsIndex: { type: Number, default: 0 },
    striker: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    nonStriker: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    currentBowler: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    resultSummary: String,
    aiSummary: String,
    playerOfMatch: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    liveStreamUrl: String,
    streamPlatform: { type: String, enum: ['youtube', 'instagram', 'other'], default: 'other' },
    qrCode: String,
  },
  { timestamps: true }
);

matchSchema.methods.getCurrentInnings = function getCurrentInnings() {
  return this.innings[this.currentInningsIndex];
};

export default mongoose.model('Match', matchSchema);
