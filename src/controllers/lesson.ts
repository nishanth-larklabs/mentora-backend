import { Request, Response, NextFunction } from 'express';
import { container } from '../container';

export const createLesson = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mentorId = req.user!.id;
    const { title, description } = req.body;

    const lesson = await container.lessonService.createLesson(mentorId, title, description);
    res.status(201).json({ success: true, message: 'Lesson created successfully', data: lesson });
  } catch (error) {
    next(error);
  }
};
