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

const executeCode = asyncHandler(async (req, res) => {
  const { language, code, input = '' } = req.body;

  // Validate request data
  if (!['python', 'cpp', 'c++'].includes(language)) {
    return res.status(400).json(new ApiResponse(400, null, 'Unsupported programming language'));
  }

  if (typeof code !== 'string' || !code.trim()) {
    return res.status(400).json(new ApiResponse(400, null, 'Code is required'));
  }

  if (typeof input !== 'string') {
    return res.status(400).json(new ApiResponse(400, null, 'Input must be a string'));
  }

  const executionServiceUrl = process.env.EXECUTION_SERVICE_URL || 'http://127.0.0.1:8001';

  try {
    const response = await fetch(`${executionServiceUrl}/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        language,
        code,
        input,
      }),
      signal: AbortSignal.timeout(10000),
    });

    const result = await response.json();

    return res
      .status(response.status)
      .json(new ApiResponse(response.status, result, 'Code execution completed'));
  } catch (error) {
    console.error('Execution service error:', error.message);

    const statusCode = error.name === 'TimeoutError' ? 504 : 503;

    return res
      .status(statusCode)
      .json(
        new ApiResponse(
          statusCode,
          null,
          statusCode === 504
            ? 'Execution service request timed out'
            : 'Unable to connect to execution service',
        ),
      );
  }
});

export { createSubmission, currentUserSubmission, executeCode };
