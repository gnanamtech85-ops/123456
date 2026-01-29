import { Router } from 'express';
import {
  getPhotos,
  searchPhotos,
  getSessions,
  getSessionDetails,
  exportSelections,
  exportComments,
  getStats,
} from '../controllers/adminController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.use(authenticateAdmin);

router.get('/photos', getPhotos);
router.get('/photos/search', searchPhotos);
router.get('/sessions', getSessions);
router.get('/sessions/:sessionId', getSessionDetails);
router.get('/export/selections', exportSelections);
router.get('/export/comments', exportComments);
router.get('/stats', getStats);

export default router;
