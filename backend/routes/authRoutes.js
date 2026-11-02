import { Router } from 'express';
import { loginUser, registerUser, getUser } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.route('/register').post(registerUser);

router.route('/login').post(loginUser);

router.route('/me').get(protect, getUser);
export default router;
