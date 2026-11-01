import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { createSubmission, currentUserSubmission } from '../controllers/submission.controller.js';

const router = Router();

router.route('/').post(protect, createSubmission);

router.route('/me').get(protect, currentUserSubmission);

export default router;
