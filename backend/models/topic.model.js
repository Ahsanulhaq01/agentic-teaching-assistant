import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    category: {
      type: String,
      enum: ['Programming', 'DSA'],
    },
    order: {
      type: Number,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

topicSchema.virtual('lessons', {
  ref: 'Lesson',
  localField: '_id',
  foreignField: 'topicId',
});
topicSchema.set('toJSON', { virtuals: true });
topicSchema.set('toObject', { virtuals: true });
const Topic = mongoose.model('Topic', topicSchema);

export default Topic;
