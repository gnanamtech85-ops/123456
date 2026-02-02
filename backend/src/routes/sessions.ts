import { Router } from 'express';
import {
  createSession,
  getSession,
  getSessionByToken,
} from '../controllers/sessionController';

const router = Router();

router.post('/', createSession);
router.get('/:sessionId', getSession);
router.get('/token/:token', getSessionByToken);

export default router;
