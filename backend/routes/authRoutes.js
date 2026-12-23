import { Router } from 'express';
import { googleAuth } from '../controllers/user.controller.js';

import {
  loginUser,
  registerUser,
  getUser,
  refreshAccessToken,
  logoutUser,
} from '../controllers/user.controller.js';

import { protect } from '../middleware/auth.js';
import { loginSchema, registerSchema } from '../validators/auth.validator.js';

import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.route('/register').post(validateRequest(registerSchema), registerUser);
router.route('/login').post(validateRequest(loginSchema), loginUser);

router.route('/refresh').post(refreshAccessToken);
router.route('/logout').post(logoutUser);
router.route('/google').post(googleAuth);

router.route('/me').get(protect, getUser);
export default router;
