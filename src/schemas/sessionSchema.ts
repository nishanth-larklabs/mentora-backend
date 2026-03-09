import { z } from 'zod';

export const createSessionSchema = z.object({
  body: z.object({
    lessonId: z.number().int().positive(),
    date: z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}/)), // Accept ISO string
    topic: z.string().min(1),
    summary: z.string().min(1),
  }),
});

export const joinSessionSchema = z.object({
  body: z.object({
    studentId: z.number().int().positive(),
  }),
});
