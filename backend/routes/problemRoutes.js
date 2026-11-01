import { Router } from 'express';
import {
  createProblem,
  deleteProblem,
  getAllProblems,
  singleProblem,
  upadateProblem,
} from '../controllers/problem.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

router.route('/').get(getAllProblems);

router.route('/:id').get(singleProblem);

router.route('/:id').post(protect, adminOnly, createProblem);
router.route('/:id').put(protect, adminOnly, upadateProblem);
router.route('/:id').delete(protect, adminOnly, deleteProblem);

export default router;
