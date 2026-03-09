import { Router } from 'express';
import { createStudent, getStudents } from '../controllers/student';
import { validateRequest } from '../middleware/validateRequest';
import { createStudentSchema } from '../schemas/studentSchema';
import { authenticate } from '../middleware/authMiddleware';
import { authorizeRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.use(authenticate);
router.use(authorizeRole([UserRole.PARENT]));

router.post('/', validateRequest(createStudentSchema), createStudent);
router.get('/', getStudents);

export default router;
