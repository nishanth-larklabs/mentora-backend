import { z } from 'zod';

export const createBookingSchema = z.object({
  body: z.object({
    studentId: z.number().int().positive(),
    lessonId: z.number().int().positive(),
  }),
});
