import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { store } from '../models/store';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'studio_secret';

router.post('/login', (req, res) => {
  const { email, password } = req.body as { email: string; password: string };
  const admin = store.adminUser;
  if (email !== admin.email) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const valid = bcrypt.compareSync(password, admin.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, { expiresIn: '8h' });
  return res.json({ token, admin: { id: admin.id, email: admin.email } });
});

export default router;
