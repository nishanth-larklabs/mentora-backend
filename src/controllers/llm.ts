import { Request, Response, NextFunction } from 'express';
import { container } from '../container';

export const summarizeText = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { text } = req.body;

    if (text.length > 10000) {
      return res.status(413).json({ success: false, error: 'Payload Too Large: Text exceeds 10,000 characters' });
    }

    const summary = await container.llmService.summarize(text);

    res.json({
      success: true,
      message: 'Text summarized successfully',
      data: {
        summary,
        model: 'gemini-2.5-flash',
      },
    });
  } catch (error: any) {
    console.error('LLM error:', error);
    if (error.message === 'LLM_SERVICE_UNCONFIGURED') {
      return res.status(502).json({ success: false, error: 'LLM service is not configured properly.' });
    }
    res.status(502).json({ success: false, error: 'Failed to communicate with LLM provider' });
  }
};
