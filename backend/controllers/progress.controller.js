import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asynchandler.js';
import Progress from './../models/progress.model.js';
import Lesson from './../models/lesson.model.js';
import Problem from '../models/problem.model.js';

const myProgress = asyncHandler(async (req, res) => {
  const progress = await Progress.find({ userId: req.user._id });

  return res.status(200).json(new ApiResponse(200, progress, 'User progress successfully fetched'));
});

const completedLessonProgress = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.body.lessonId);

  if (!lesson) {
    return res.status(404).json(new ApiResponse(404, null, 'Lesson not found'));
  }

  const progress = await Progress.findOneAndUpdate(
    { userId: req.user._id, topicId: lesson.topicId },
    {
      $addToSet: { completedLessons: lesson._id },
      $set: { lastAccessed: new Date() },
    },
    { returnDocument: 'after', upsert: true, runValidators: true },
  );

  return res
    .status(200)
    .json(new ApiResponse(200, progress, 'Lesson progress successfully updated'));
});

const solvedProblemProgress = asyncHandler(async (req, res) => {
  const { problemId } = req.body;
  const problem = await Problem.findById(problemId);
  if (!problem) {
    return res.status(404).json(new ApiResponse(404, null, 'Problem not found'));
  }

  const progress = await Progress.findOneAndUpdate(
    { userId: req.user._id, topicId: problem.topicId },
    {
      $addToSet: { solvedProblems: problem._id },
      $set: { lastAccessed: new Date() },
    },
    { returnDocument: 'after', upsert: true, runValidators: true },
  );

  return res
    .status(200)
    .json(new ApiResponse(200, progress, 'Problem progress successfully updated'));
});
export { myProgress, completedLessonProgress, solvedProblemProgress };
