import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: [
        'match_reminder',
        'tournament_approved',
        'recruitment_new',
        'recruitment_accepted',
        'live_score',
        'follow',
        'verification',
        'general',
      ],
      default: 'general',
    },
    title: String,
    message: String,
    link: String,
    isRead: { type: Boolean, default: false },
    meta: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
