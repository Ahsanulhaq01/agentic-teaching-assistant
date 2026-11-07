import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  myProgress,
  completedLessonProgress,
  solvedProblemProgress,
} from '../controllers/progress.controller.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { completedLessonSchema, solvedProblemSchema } from './../validators/progress.vaildator.js';

const router = Router();

router.route('/me').get(myProgress);

router
  .route('/complete-lesson')
  .post(protect, validateRequest(completedLessonSchema), completedLessonProgress);

router
  .route('/solve-problem')
  .post(protect, validateRequest(solvedProblemSchema), solvedProblemProgress);

export default router;
