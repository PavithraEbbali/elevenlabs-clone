import mongoose from 'mongoose';

const AudioSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
    unique: true, // Ensure each language has only one entry
  },
  url: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: false,
  },
  description: {
    type: String,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
AudioSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Audio || mongoose.model('Audio', AudioSchema);