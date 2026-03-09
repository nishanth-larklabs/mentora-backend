import { Request, Response, NextFunction } from 'express';
import { container } from '../container';

export const createBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parentId = req.user!.id;
    const { studentId, lessonId } = req.body;

    const booking = await container.bookingService.createBooking(parentId, studentId, lessonId);
    res.status(201).json({ success: true, message: 'Booking created successfully', data: booking });
  } catch (error: any) {
    if (error.message === 'Student not found or does not belong to you') {
      return res.status(403).json({ success: false, error: error.message });
    }
    if (error.message === 'Lesson not found') {
      return res.status(404).json({ success: false, error: error.message });
    }
    if (error.message === 'Student is already enrolled in this lesson') {
      return res.status(400).json({ success: false, error: error.message });
    }
    next(error);
  }
};
