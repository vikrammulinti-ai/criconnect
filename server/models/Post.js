import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    mediaUrl: String,
    mediaType: { type: String, enum: ['image', 'video', null], default: null },
    match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match' },
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    tournament: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament' },
    tags: [String],
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
