import { Router } from 'express';
import authRoutes from './auth';
import sessionRoutes from './sessions';
import aiRoutes from './ai';
import adminRoutes from './admin';
import downloadRoutes from './downloads';
import backgroundRoutes from './background';
import driveRoutes from './drive';

const router = Router();

router.use('/api/admin', authRoutes);
router.use('/api/sessions', sessionRoutes);
router.use('/api/ai', aiRoutes);
router.use('/api/admin', adminRoutes);
router.use('/api', downloadRoutes);
router.use('/api/background', backgroundRoutes);
router.use('/api/drive', driveRoutes);

export default router;
