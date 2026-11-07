import mongoose, { Schema } from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    topicId: {
      type: Schema.Types.ObjectId,
      ref: 'Topic',
    },
    completedLessons: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Lesson',
      },
    ],
    solvedProblems: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Problem',
      },
    ],
    lastAccessed: {
      type: Date,
    },
    percentComplete: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const Progress = mongoose.model('Progress', progressSchema);

export default Progress;
