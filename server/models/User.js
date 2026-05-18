import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: {
      type: String,
      enum: ['admin', 'organizer', 'scorer', 'player', 'viewer'],
      default: 'viewer',
    },
    profileImage: String,
    college: String,
    bio: String,
    verificationBadges: [
      {
        type: { type: String, enum: ['college_player', 'coach', 'organizer'] },
        grantedAt: { type: Date, default: Date.now },
        grantedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      },
    ],
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    followingTeams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
    followingTournaments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tournament' }],
    notificationPrefs: {
      matchReminders: { type: Boolean, default: true },
      recruitment: { type: Boolean, default: true },
      social: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = function matchPassword(entered) {
  return bcrypt.compare(entered, this.password);
};

export default mongoose.model('User', userSchema);
