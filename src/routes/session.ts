import { Router } from 'express';
import { createSession, getSessions, joinSession } from '../controllers/session';
import { validateRequest } from '../middleware/validateRequest';
import { createSessionSchema, joinSessionSchema } from '../schemas/sessionSchema';
import { authenticate } from '../middleware/authMiddleware';
import { authorizeRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/', authenticate, authorizeRole([UserRole.MENTOR]), validateRequest(createSessionSchema), createSession);
router.post('/:id/join', authenticate, authorizeRole([UserRole.PARENT]), validateRequest(joinSessionSchema), joinSession);

export default router;
