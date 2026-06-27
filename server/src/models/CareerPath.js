import mongoose from 'mongoose';

const careerPathSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    domain: {
      type: String,
      required: true,
      trim: true,
      // e.g. 'Technology', 'Business', 'Design'
    },
    description: {
      type: String,
      required: true,
    },
    keySkills: [
      {
        type: String,
        trim: true,
      },
    ],
    roadmap: [
      {
        step: { type: String, required: true },
        detail: { type: String },
      },
    ],
    salaryRange: {
      type: String,
      // e.g. '₹4L – ₹18L' — kept as a simple string to match your frontend
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
        // used for quiz matching, e.g. 'analytical', 'creative', 'people-facing'
      },
    ],
  },
  { timestamps: true }
);

careerPathSchema.index({ domain: 1 });
careerPathSchema.index({ tags: 1 });

export default mongoose.model('CareerPath', careerPathSchema);