import { Router } from 'express';
import { loginUser, registerUser, getUser } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js';
import { loginSchema, registerSchema } from '../validators/auth.validator.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.route('/register').post(validateRequest(registerSchema), registerUser);

router.route('/login').post(validateRequest(loginSchema), loginUser);

router.route('/me').get(protect, getUser);
export default router;
