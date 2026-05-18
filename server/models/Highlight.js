import mongoose from 'mongoose';

const highlightSchema = new mongoose.Schema(
  {
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match' },
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    title: String,
    mediaUrl: { type: String, required: true },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    caption: String,
  },
  { timestamps: true }
);

export default mongoose.model('Highlight', highlightSchema);
