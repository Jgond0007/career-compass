import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      default: 'Untitled resume',
      trim: true,
    },
    fullName: { type: String, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    location: { type: String, trim: true },
    summary: { type: String, trim: true },
    education: [
      {
        institution: { type: String, trim: true },
        degree: { type: String, trim: true },
        year: { type: String, trim: true },
      },
    ],
    experience: [
      {
        company: { type: String, trim: true },
        role: { type: String, trim: true },
        duration: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    skills: { type: String, trim: true },
  },
  { timestamps: true }
);

resumeSchema.index({ user: 1 });

export default mongoose.model('Resume', resumeSchema);