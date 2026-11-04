import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  getChat,
  getExplanation,
  getHint,
  getSteps,
  getFeedback,
} from '../controllers/aiAgent.controller.js';

const router = Router();

router.route('/explain').post(getExplanation);
router.route('/hint').post(protect, getHint);
router.route('/steps').post(protect, getSteps);
router.route('/feedback').post(protect, getFeedback);
router.route('/chat').post(protect, getChat);

export default router;
