import { Router } from 'express';
import { createLesson } from '../controllers/lesson';
import { getSessions } from '../controllers/session';
import { validateRequest } from '../middleware/validateRequest';
import { createLessonSchema } from '../schemas/lessonSchema';
import { authenticate } from '../middleware/authMiddleware';
import { authorizeRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/', authenticate, authorizeRole([UserRole.MENTOR]), validateRequest(createLessonSchema), createLesson);
router.get('/:id/sessions', authenticate, getSessions);

export default router;
