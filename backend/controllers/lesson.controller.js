import Lesson from '../models/lesson.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asynchandler.js';

const getLessons = asyncHandler(async (req, res) => {
  const filter = req.query.topicId ? { topicId: req.query.topicId } : {};

  const lessons = await Lesson.find(filter);
  return res.status(200).json(new ApiResponse(200, lessons, 'lessons Successfully fetched'));
});

const getSingleLesson = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const lesson = await Lesson.findById(id);

  if (!lesson) {
    return res.status(404).json(new ApiResponse(404, null, 'lesson not found'));
  }

  return res.status(200).json(new ApiResponse(200, lesson, 'lesson successfully fetched'));
});

const createLesson = asyncHandler(async (req, res) => {
  const lesson = new Lesson(req.body);
  const createdLesson = await lesson.save();

  return res.status(201).json(new ApiResponse(201, createdLesson, 'New lesson created'));
});

const updateLesson = asyncHandler(async (req, res) => {
  const updatedLesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!updatedLesson) {
    return res.status(404).json(new ApiResponse(404, null, 'lesson you want to upadate not found'));
  }

  return res.status(200).json(new ApiResponse(200, updatedLesson, 'lesson updated successfully'));
});

const deleteLesson = asyncHandler(async (req, res) => {
  const deletedLesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!deletedLesson) {
    return res.status(404).json(new ApiResponse(404, null, 'lesson you want to delete not found'));
  }

  return res.status(200).json(new ApiResponse(200, deletedLesson, 'lesson deleted successfully'));
});
export { getLessons, getSingleLesson, createLesson, updateLesson, deleteLesson };
