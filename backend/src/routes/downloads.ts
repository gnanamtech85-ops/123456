import { Router } from 'express';
import {
  downloadSelected,
  downloadAll,
  downloadWithComments,
  downloadByQuality,
} from '../controllers/downloadController';

const router = Router();

router.post('/:sessionId/download/selected', downloadSelected);
router.post('/:sessionId/download/all', downloadAll);
router.post('/:sessionId/download/with-comments', downloadWithComments);
router.post('/:sessionId/download/by-quality', downloadByQuality);

export default router;
