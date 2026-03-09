import { Request, Response, NextFunction } from 'express';
import { container } from '../container';

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, role } = req.body;
    const data = await container.authService.signup(email, password, role);
    res.status(201).json({ success: true, message: 'User signed up successfully', data });
  } catch (error: any) {
    if (error.message === 'User with this email already exists') {
      return res.status(400).json({ success: false, error: error.message });
    }
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const data = await container.authService.login(email, password);
    res.json({ success: true, message: 'Login successful', data });
  } catch (error: any) {
    if (error.message === 'Invalid email or password') {
      return res.status(401).json({ success: false, error: error.message });
    }
    next(error);
  }
};

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }

    const data = await container.authService.getMe(userId);
    res.json({ success: true, message: 'Profile retrieved successfully', data });
  } catch (error: any) {
    if (error.message === 'User not found') {
      return res.status(404).json({ success: false, error: error.message });
    }
    next(error);
  }
};
