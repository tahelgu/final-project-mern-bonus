import { Router } from 'express';
import { register, login, me, registerSchema, loginSchema, forgotPassword, resetPassword, forgotSchema, resetSchema } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/me', auth, me);
router.post('/forgot', validate(forgotSchema), forgotPassword);
router.post('/reset', validate(resetSchema), resetPassword);

export default router;
