import { Router } from 'express';
import {
  analyzePhoto,
  analyzeFaces,
  getAIData,
  batchAnalyze,
} from '../controllers/aiController';

const router = Router();

router.post('/:photoId/analyze', analyzePhoto);
router.post('/:photoId/analyze-faces', analyzeFaces);
router.get('/:photoId/ai-data', getAIData);
router.post('/batch/:sessionId', batchAnalyze);

export default router;
