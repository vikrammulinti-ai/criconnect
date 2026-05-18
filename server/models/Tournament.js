import mongoose from 'mongoose';

const tournamentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
    matches: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Match' }],
    startDate: Date,
    endDate: Date,
    venue: String,
    college: String,
    format: { type: String, enum: ['T10', 'T20', 'ODI'], default: 'T20' },
    oversPerInnings: { type: Number, default: 20 },
    status: { type: String, enum: ['draft', 'upcoming', 'live', 'completed'], default: 'draft' },
    winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    pointsTable: [
      {
        team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
        played: { type: Number, default: 0 },
        won: { type: Number, default: 0 },
        lost: { type: Number, default: 0 },
        tied: { type: Number, default: 0 },
        nrr: { type: Number, default: 0 },
        points: { type: Number, default: 0 },
        runsFor: { type: Number, default: 0 },
        oversFor: { type: Number, default: 0 },
        runsAgainst: { type: Number, default: 0 },
        oversAgainst: { type: Number, default: 0 },
      },
    ],
    orangeCapHolder: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    purpleCapHolder: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    qrCode: String,
  },
  { timestamps: true }
);

export default mongoose.model('Tournament', tournamentSchema);
