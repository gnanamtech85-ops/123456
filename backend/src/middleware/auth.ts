import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { store } from '../models/store';

const JWT_SECRET = process.env.JWT_SECRET || 'studio_secret';

export type AuthRequest = Request & { admin?: { id: string; email: string } };

export const authenticateAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ message: 'Missing token' });
  }
  const token = header.replace('Bearer ', '');
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { id: string; email: string };
    const admin = store.adminUser;
    if (payload.id !== admin.id) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.admin = payload;
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
