import { Router } from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  createLessonSchema,
  updateLessonSchema,
  lessonParamsSchema,
  getLessonsQuerySchema,
} from '../validators/lesson.validator.js';
import {
  getLessons,
  getSingleLesson,
  createLesson,
  deleteLesson,
  updateLesson,
} from '../controllers/lesson.controller.js';

const router = Router();

router.route('/').get(validateRequest(getLessonsQuerySchema, 'query'), getLessons);

router.route('/:id').get(validateRequest(lessonParamsSchema, 'params'), getSingleLesson);

router.route('/').post(validateRequest(createLessonSchema), createLesson);

router
  .route('/:id')
  .put(
    protect,
    adminOnly,
    validateRequest(lessonParamsSchema, 'params'),
    validateRequest(updateLessonSchema),
    updateLesson,
  );

router
  .route('/:id')
  .delete(protect, adminOnly, validateRequest(lessonParamsSchema, 'params'), deleteLesson);

export default router;
