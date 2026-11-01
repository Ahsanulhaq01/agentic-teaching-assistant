import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  myProgress,
  completedLessonProgress,
  solvedProblemProgress,
} from '../controllers/progress.controller.js';

const router = Router();

router.route('/me').get(protect, myProgress);

router.route('/complete-lesson').post(protect, completedLessonProgress);

router.route('/solve-problem').post(protect, solvedProblemProgress);

export default router;
