import { Router } from 'express';
import { store } from '../models/store';
import { streamPhotoZip, streamPhotoZipWithComments } from '../services/zipGeneration';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.post('/sessions/:sessionId/download/selected', (req, res) => {
  const sessionId = req.params.sessionId;
  const selectedIds = new Set(store.listSelections(sessionId).map((selection) => selection.photoId));
  const photos = store.listPhotosBySession(sessionId).filter((photo) => selectedIds.has(photo.id));
  streamPhotoZip(res, photos, `${sessionId}_Selected_${new Date().toISOString().slice(0, 10)}`);
});

router.post('/sessions/:sessionId/download/all', (req, res) => {
  const sessionId = req.params.sessionId;
  const photos = store.listPhotosBySession(sessionId);
  streamPhotoZip(res, photos, `${sessionId}_All_${new Date().toISOString().slice(0, 10)}`);
});

router.post('/sessions/:sessionId/download/with-comments', (req, res) => {
  const sessionId = req.params.sessionId;
  const selectedIds = new Set(store.listSelections(sessionId).map((selection) => selection.photoId));
  const photos = store.listPhotosBySession(sessionId).filter((photo) => selectedIds.has(photo.id));
  streamPhotoZipWithComments(res, sessionId, photos, `${sessionId}_Selected_${new Date().toISOString().slice(0, 10)}`);
});

router.post('/sessions/:sessionId/download/by-quality', (req, res) => {
  const sessionId = req.params.sessionId;
  const { minQuality = 80 } = req.body as { minQuality?: number };
  const photos = store.listPhotosBySession(sessionId).filter((photo) => photo.ai.qualityScore >= minQuality);
  streamPhotoZip(res, photos, `${sessionId}_Quality_${new Date().toISOString().slice(0, 10)}`);
});

router.get('/admin/export/photos-zip', authenticateAdmin, (req, res) => {
  const { sessionId, filter } = req.query as { sessionId: string; filter?: string };
  const photos = store.listPhotosBySession(sessionId || '');
  const selectedIds = new Set(store.listSelections(sessionId || '').map((selection) => selection.photoId));
  const filtered = filter === 'selected' ? photos.filter((photo) => selectedIds.has(photo.id)) : photos;
  streamPhotoZip(res, filtered, `${sessionId}_Admin_${filter || 'all'}_${new Date().toISOString().slice(0, 10)}`);
});

router.get('/admin/export/selections', authenticateAdmin, (req, res) => {
  const { sessionId } = req.query as { sessionId?: string };
  const selections = sessionId ? store.listSelections(sessionId) : Array.from(store.selections.values());
  const csv = ['photoId,sessionId,createdAt'];
  selections.forEach((selection) => {
    csv.push(`${selection.photoId},${selection.sessionId},${selection.createdAt}`);
  });
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=selections.csv');
  res.send(csv.join('\n'));
});

router.get('/admin/export/comments', authenticateAdmin, (req, res) => {
  const { sessionId } = req.query as { sessionId?: string };
  const comments = sessionId ? store.listCommentsBySession(sessionId) : Array.from(store.comments.values());
  const csv = ['photoId,sessionId,commentText,createdAt'];
  comments.forEach((comment) => {
    csv.push(`${comment.photoId},${comment.sessionId},"${comment.commentText}",${comment.createdAt}`);
  });
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=comments.csv');
  res.send(csv.join('\n'));
});

router.get('/admin/export/all-data', authenticateAdmin, (req, res) => {
  const { sessionId } = req.query as { sessionId?: string };
  const sessions = sessionId ? [store.getSession(sessionId)].filter(Boolean) : store.listSessions();
  const payload = sessions.map((session) => ({
    session,
    photos: store.listPhotosBySession(session!.id),
    selections: store.listSelections(session!.id),
    comments: store.listCommentsBySession(session!.id),
  }));
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', 'attachment; filename=all-data.json');
  res.send(JSON.stringify(payload, null, 2));
});

export default router;
