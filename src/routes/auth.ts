import { Router } from 'express';
import { signup, login, getMe } from '../controllers/auth';
import { validateRequest } from '../middleware/validateRequest';
import { signupSchema, loginSchema } from '../schemas/authSchema';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.post('/signup', validateRequest(signupSchema), signup);
router.post('/login', validateRequest(loginSchema), login);
router.get('/me', authenticate, getMe);

export default router;
