import { Router } from 'express';
import { authenticateAdmin } from '../middleware/auth';
import { store } from '../models/store';

const router = Router();

router.use(authenticateAdmin);

router.get('/photos', (req, res) => {
  const { filter, sortBy, scene } = req.query as { filter?: string; sortBy?: string; scene?: string };
  let photos = store.listPhotos();
  if (filter === 'selected') {
    const selected = new Set(store.listSelections(req.query.sessionId as string || '').map((sel) => sel.photoId));
    photos = photos.filter((photo) => selected.has(photo.id));
  }
  if (filter === 'unselected') {
    const selected = new Set(store.listSelections(req.query.sessionId as string || '').map((sel) => sel.photoId));
    photos = photos.filter((photo) => !selected.has(photo.id));
  }
  if (filter === 'commented') {
    const commentedIds = new Set(store.listCommentsBySession(req.query.sessionId as string || '').map((comment) => comment.photoId));
    photos = photos.filter((photo) => commentedIds.has(photo.id));
  }
  if (filter === 'high-quality') {
    photos = photos.filter((photo) => photo.ai.qualityScore >= 85);
  }
  if (scene) {
    photos = photos.filter((photo) => photo.ai.sceneType === scene);
  }
  if (sortBy === 'quality') {
    photos = [...photos].sort((a, b) => b.ai.qualityScore - a.ai.qualityScore);
  }
  if (sortBy === 'faces') {
    photos = [...photos].sort((a, b) => b.ai.faceCount - a.ai.faceCount);
  }
  if (sortBy === 'scene') {
    photos = [...photos].sort((a, b) => a.ai.sceneType.localeCompare(b.ai.sceneType));
  }
  return res.json({ photos });
});

router.get('/photos/search', (req, res) => {
  const q = (req.query.q as string) || '';
  const photos = store.listPhotos().filter((photo) => photo.fileName.toLowerCase().includes(q.toLowerCase()));
  return res.json({ photos });
});

router.get('/photos/:photoId/comments', (req, res) => {
  const comments = store.listCommentsByPhoto(req.params.photoId);
  return res.json({ comments });
});

router.get('/sessions', (req, res) => {
  return res.json({ sessions: store.listSessions() });
});

router.get('/sessions/:sessionId', (req, res) => {
  const session = store.getSession(req.params.sessionId);
  if (!session) return res.status(404).json({ message: 'Session not found' });
  return res.json({
    session,
    photos: store.listPhotosBySession(session.id),
    selections: store.listSelections(session.id),
    comments: store.listCommentsBySession(session.id),
  });
});

router.get('/stats', (req, res) => {
  const photos = store.listPhotos();
  const avgQuality = photos.reduce((sum, photo) => sum + photo.ai.qualityScore, 0) / (photos.length || 1);
  const scenes = photos.reduce<Record<string, number>>((acc, photo) => {
    acc[photo.ai.sceneType] = (acc[photo.ai.sceneType] || 0) + 1;
    return acc;
  }, {});
  return res.json({ avgQuality, scenes });
});

export default router;
