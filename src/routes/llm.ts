import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { summarizeText } from '../controllers/llm';
import { validateRequest } from '../middleware/validateRequest';
import { summarizeSchema } from '../schemas/llmSchema';

const router = Router();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 5, // limit each IP to 5 requests per windowMs
  message: { success: false, error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/summarize', limiter, validateRequest(summarizeSchema), summarizeText);

export default router;
