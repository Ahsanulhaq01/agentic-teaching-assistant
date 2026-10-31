import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asynchandler.js';
import Problem from '../models/problem.model.js';

const getAllProblems = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.category) {
    filter.category = req.query.category;
  }
  if (req.query.difficulty) {
    filter.difficulty = req.query.difficulty;
  }

  const problems = await Problem.find(filter);

  return res.status(200).json(new ApiResponse(200, problems, 'Problems successfully fetched'));
});

const singleProblem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const problem = await Problem.findById(id);

  if (!problem) {
    return res.status(404).json(new ApiResponse(404, null, 'Problem not found '));
  }

  return res.status(200).json(new ApiResponse(200, problem, 'Problem successfully fetched'));
});

const createProblem = asyncHandler(async (req, res) => {
  const problem = new Problem(req.body);

  const createdProblem = await problem.save();

  return res.status(201).json(new ApiResponse(201, createdProblem, 'new Problem created'));
});

const upadateProblem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updatedProblem = await Problem.findByIdAndUpdate(id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!updatedProblem) {
    return res
      .status(404)
      .json(new ApiResponse(404).json(new ApiResponse(404, null, 'problem not found')));
  }

  return res
    .status(200)
    .json(new ApiResponse(200, updatedProblem, 'Problem successfully updated '));
});

const deleteProblem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deletedProblem = await Problem.findByIdAndDelete(id);

  if (deletedProblem) {
    return res.status(404).json(new ApiResponse(404, null, 'problem not found'));
  }

  return res.status(200).json(new ApiResponse(200, deletedProblem, 'problem deteled successfully'));
});

export { getAllProblems, singleProblem, createProblem, upadateProblem, deleteProblem };
