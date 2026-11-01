import { Router } from 'express';
import { adminOnly } from '../middleware/auth.js';
import {
  getLessons,
  getSingleLesson,
  createLesson,
  deleteLesson,
} from '../controllers/lesson.controller.js';

const router = Router();

router.route('/').get(getLessons);

router.route('/:id').get(getSingleLesson);

router.route('/').post(adminOnly, createLesson);

router.route('/:id').delete(adminOnly, deleteLesson);

export default router;
