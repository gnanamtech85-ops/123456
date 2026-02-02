import { Router } from 'express';
import { runPhotoAnalysisBatch } from '../jobs/photoAnalysisJob';

const router = Router();

router.post('/sessions/:sessionId/analyze', (req, res) => {
  const result = runPhotoAnalysisBatch(req.params.sessionId);
  return res.json(result);
});

export default router;
