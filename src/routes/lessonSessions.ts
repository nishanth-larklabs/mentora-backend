import { Router } from 'express';
import { getSessions } from '../controllers/session';
import { authenticate } from '../middleware/authMiddleware';

const extraLessonRouter = Router();

// Route: GET /lessons/:id/sessions
extraLessonRouter.get('/:id/sessions', authenticate, getSessions);

export default extraLessonRouter;
