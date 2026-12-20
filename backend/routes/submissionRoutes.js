import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  createSubmission,
  currentUserSubmission,
  executeCode,
} from '../controllers/submission.controller.js';
import { createSubmissionSchema } from '../validators/submission.validator.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.route('/').post(protect, validateRequest(createSubmissionSchema), createSubmission);
router.route('/execute').post(executeCode);

router.route('/me').get(protect, currentUserSubmission);

export default router;
