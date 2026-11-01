import mongoose from 'mongoose';
import Topic from '../models/topic.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asynchandler.js';

const allTopic = asyncHandler(async (req, res) => {
  const topics = await Topic.find({ isPublished: true }).sort({ order: 1 });

  return res.status(200).json(new ApiResponse(200, topics, 'Successfully all topics get fetched'));
});

const singleTopic = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json(new ApiResponse(400, null, 'Invalid topic ID'));
  }

  const topic = await Topic.findById(id);

  if (!topic) {
    return res.status(404).json(new ApiResponse(404, null, 'Topic not found'));
  }

  return res.status(200).json(new ApiResponse(200, topic, 'topic successfully fetched'));
});

const createTopic = asyncHandler(async (req, res) => {
  const topic = new Topic(req.body);
  const createdTopic = await topic.save();
  return res.status(201).json(new ApiResponse(201, createdTopic, 'topic created successfully'));
});

const updateTopic = asyncHandler(async (req, res) => {
  const updatedTopic = await Topic.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!updatedTopic) {
    return res.status(404).json(new ApiResponse(404, null, 'Topic not found'));
  }

  return res.status(200).json(new ApiResponse(200, updatedTopic, 'Topic updated successfully'));
});

const deleteTopic = asyncHandler(async (req, res) => {
  const deletedTopic = await Topic.findByIdAndDelete(req.params.id);

  if (!deletedTopic) {
    return res.status(404).json(new ApiResponse(404, null, 'Topic not found'));
  }

  return res.status(200).json(new ApiResponse(200, deleteTopic, 'Topic Deleted'));
});
export { allTopic, singleTopic, createTopic, updateTopic, deleteTopic };
