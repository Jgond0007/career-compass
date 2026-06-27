import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    selectedTags: [{ type: String, trim: true, lowercase: true }],
    resultPaths: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CareerPath',
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Quiz', quizSchema);