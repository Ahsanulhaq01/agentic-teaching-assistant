import { Router } from 'express';
import {
  allTopic,
  singleTopic,
  createTopic,
  updateTopic,
  deleteTopic,
} from '../controllers/topic.controller.js';
import { protect, adminOnly } from './../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  createTopicSchema,
  updateTopicSchema,
  topicParamsSchema,
} from '../validators/topic.validator.js';

const router = Router();

router.route('/').get(allTopic);

router.route('/:id').get(validateRequest(topicParamsSchema), singleTopic);

router.route('/').post(protect, adminOnly, validateRequest(createTopicSchema), createTopic);

router
  .route('/:id')
  .put(
    protect,
    adminOnly,
    validateRequest(topicParamsSchema),
    validateRequest(updateTopicSchema),
    updateTopic,
  );

router
  .route('/:id')
  .delete(protect, adminOnly, validateRequest(topicParamsSchema), protect, adminOnly, deleteTopic);

export default router;
