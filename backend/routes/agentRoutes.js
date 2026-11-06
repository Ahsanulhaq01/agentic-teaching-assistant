import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  getChat,
  getExplanation,
  getHint,
  getSteps,
  getFeedback,
} from '../controllers/aiAgent.controller.js';
import { validateRequest } from '../middleware/validateRequest.js';

import {
  explainSchema,
  hintSchema,
  feedbackSchema,
  stepsSchema,
  chatSchema,
} from '../validators/aiAgent.validator.js';

const router = Router();

router.route('/explain').post(validateRequest(explainSchema), getExplanation);
router.route('/hint').post(protect, validateRequest(hintSchema), getHint);
router.route('/steps').post(protect, validateRequest(stepsSchema), getSteps);
router.route('/feedback').post(protect, validateRequest(feedbackSchema), getFeedback);
router.route('/chat').post(protect, validateRequest(chatSchema), getChat);

export default router;
