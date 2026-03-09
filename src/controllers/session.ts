import { Request, Response, NextFunction } from 'express';
import { container } from '../container';

export const createSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mentorId = req.user!.id;
    const { lessonId, date, topic, summary } = req.body;

    const session = await container.sessionService.createSession(mentorId, lessonId, date, topic, summary);
    res.status(201).json({ success: true, message: 'Session created successfully', data: session });
  } catch (error: any) {
    if (error.message === 'Lesson not found or you are not the mentor') {
      return res.status(403).json({ success: false, error: error.message });
    }
    next(error);
  }
};

export const getSessions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lessonId = parseInt(req.params.id as string, 10);
    if (isNaN(lessonId)) {
      return res.status(400).json({ success: false, error: 'Invalid lesson ID' });
    }

    const sessions = await container.sessionService.getSessions(lessonId);
    res.json({ success: true, message: 'Sessions retrieved successfully', data: sessions });
  } catch (error) {
    next(error);
  }
};

export const joinSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const sessionId = parseInt(req.params.id as string, 10);
    const { studentId } = req.body;

    if (isNaN(sessionId)) {
      return res.status(400).json({ success: false, error: 'Invalid session ID' });
    }

    const attendance = await container.sessionService.joinSession(sessionId, studentId);
    res.status(201).json({ success: true, message: 'Session joined successfully', data: attendance });
  } catch (error: any) {
    if (error.message === 'Session not found') {
      return res.status(404).json({ success: false, error: error.message });
    }
    if (error.message === 'Student is not enrolled in this lesson') {
      return res.status(403).json({ success: false, error: error.message });
    }
    if (error.message === 'Attendance already marked') {
      return res.status(400).json({ success: false, error: error.message });
    }
    next(error);
  }
};
