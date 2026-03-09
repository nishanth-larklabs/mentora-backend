import { Request, Response, NextFunction } from 'express';
import { container } from '../container';

export const createStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parentId = req.user!.id;
    const { name } = req.body;

    const student = await container.studentService.createStudent(parentId, name);
    res.status(201).json({ success: true, message: 'Student created successfully', data: student });
  } catch (error) {
    next(error);
  }
};

export const getStudents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parentId = req.user!.id;
    const students = await container.studentService.getStudentsByParent(parentId);
    res.json({ success: true, message: 'Students retrieved successfully', data: students });
  } catch (error) {
    next(error);
  }
};
