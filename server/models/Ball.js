import mongoose from 'mongoose';

const ballSchema = new mongoose.Schema(
  {
    match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true, index: true },
    inningsIndex: { type: Number, default: 0 },
    overNumber: { type: Number, required: true },
    ballInOver: { type: Number, required: true },
    legalBall: { type: Boolean, default: true },
    batsman: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    bowler: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    runs: { type: Number, default: 0 },
    extraType: { type: String, enum: ['wide', 'no_ball', 'bye', 'leg_bye', null], default: null },
    extraRuns: { type: Number, default: 0 },
    isWicket: { type: Boolean, default: false },
    wicketType: String,
    dismissedPlayer: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    commentary: String,
    displayLabel: String,
  },
  { timestamps: true }
);

ballSchema.index({ match: 1, createdAt: -1 });

export default mongoose.model('Ball', ballSchema);
