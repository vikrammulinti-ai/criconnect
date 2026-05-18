import mongoose from 'mongoose';

const recruitmentSchema = new mongoose.Schema(
  {
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tournament: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament' },
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    title: { type: String, required: true },
    roleNeeded: {
      type: String,
      enum: ['batsman', 'bowler', 'all-rounder', 'wicket-keeper', 'coach', 'other'],
      required: true,
    },
    location: String,
    description: String,
    applications: [
      {
        applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        playerProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
        message: String,
        status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
        appliedAt: { type: Date, default: Date.now },
      },
    ],
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
  },
  { timestamps: true }
);

export default mongoose.model('Recruitment', recruitmentSchema);
