import { Router } from 'express';
import { createBooking } from '../controllers/booking';
import { validateRequest } from '../middleware/validateRequest';
import { createBookingSchema } from '../schemas/bookingSchema';
import { authenticate } from '../middleware/authMiddleware';
import { authorizeRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/', authenticate, authorizeRole([UserRole.PARENT]), validateRequest(createBookingSchema), createBooking);

export default router;
