import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, sparse: true },
    logo: String,
    jerseyColor: { type: String, default: '#10b981' },
    bannerImage: String,
    captain: { type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' },
    coach: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PlayerProfile' }],
    college: String,
    tournaments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tournament' }],
    record: { wins: { type: Number, default: 0 }, losses: { type: Number, default: 0 }, ties: { type: Number, default: 0 } },
    qrCode: String,
  },
  { timestamps: true }
);

teamSchema.pre('save', function setSlug(next) {
  if (!this.slug && this.name) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, '-');
  }
  next();
});

export default mongoose.model('Team', teamSchema);
