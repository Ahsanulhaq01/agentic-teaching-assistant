import { ApiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asynchandler.js';
import Submission from './../models/submission.model.js';

const createSubmission = asyncHandler(async (req, res) => {
  const submission = new Submission({
    userId: req.user._id,
    problemId: req.body.problemId,
    code: req.body.code,
    language: req.body.language,
  });

  const createdSubmission = await submission.save();

  return res.status(201).json(new ApiResponse(201, createdSubmission, 'new submission created '));
});

const currentUserSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.find({ userId: req.user._id }).sort({ createdAt: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, submission, 'current submission successfully fetched'));
});
export { createSubmission, currentUserSubmission };
