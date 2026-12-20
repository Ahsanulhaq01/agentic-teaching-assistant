import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
    },
    category: {
      type: String,
      enum: ['Programming', 'DSA'],
    },
    starterCode: {
      python: {
        type: String,
        // required: true,
      },
      cpp: {
        type: String,
        // required: true,
      },
    },
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      required: true,
    },
    testCases: [
      {
        input: {
          type: String,
          required: true,
        },
        expectedOutput: {
          type: String,
        },
      },
    ],
  },
  { timestamps: true },
);

const Problem = mongoose.model('Problem', problemSchema);

export default Problem;
