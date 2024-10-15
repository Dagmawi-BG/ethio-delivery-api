import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = req.body;
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: { name, email }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    const token = jwt.sign({ id: 'user_1', email }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '24h' });
    res.status(200).json({
      success: true,
      token
    });
  } catch (error) {
    next(error);
  }
};
