import { Router } from 'express';
import {
  createProblem,
  deleteProblem,
  getAllProblems,
  singleProblem,
  updateProblem,
} from '../controllers/problem.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';

import {
  createProblemSchema,
  updateProblemSchema,
  problemParamsSchema,
  getProblemsQuerySchema,
} from '../validators/problem.validator.js';

const router = Router();

router.route('/').get(validateRequest(getProblemsQuerySchema, 'query'), getAllProblems);

router.route('/:id').get(validateRequest(problemParamsSchema, 'params'), singleProblem);

router.route('/').post(protect, adminOnly, validateRequest(createProblemSchema), createProblem);
router
  .route('/:id')
  .put(
    protect,
    adminOnly,
    validateRequest(problemParamsSchema, 'params'),
    validateRequest(updateProblemSchema),
    updateProblem,
  );
router
  .route('/:id')
  .delete(protect, adminOnly, validateRequest(problemParamsSchema, 'params'), deleteProblem);

export default router;
