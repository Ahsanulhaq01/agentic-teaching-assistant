import { Router } from 'express';
import {
  allTopic,
  singleTopic,
  createTopic,
  updateTopic,
  deleteTopic,
} from '../controllers/topic.controller.js';
import { protect, adminOnly } from './../middleware/auth.js';

const router = Router();

router.route('/').get(allTopic);

router.route('/:id').get(singleTopic);

router.route('/').post(protect, adminOnly, createTopic);

router.route('/:id').put(protect, adminOnly, updateTopic);

router.route('/:id').delete(protect, adminOnly, deleteTopic);

export default router;
