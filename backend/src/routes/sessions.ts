import { Router } from 'express';
import { store } from '../models/store';
import { fetchDriveImages, parseDriveFolderId } from '../services/googleDrive';

const router = Router();

router.post('/', async (req, res) => {
  const { clientName, clientEmail, driveFolderUrl, expiresInDays = 7 } = req.body as {
    clientName: string;
    clientEmail?: string;
    driveFolderUrl: string;
    expiresInDays?: number;
  };
  if (!clientName || !driveFolderUrl) {
    return res.status(400).json({ message: 'clientName and driveFolderUrl are required' });
  }
  try {
    const folderId = parseDriveFolderId(driveFolderUrl);
    if (!folderId) {
      return res.status(400).json({ message: 'Invalid Google Drive folder URL' });
    }
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000).toISOString();
    const session = store.createSession({
      clientName,
      clientEmail,
      driveFolder: folderId,
      expiresAt,
    });
    const driveFiles = await fetchDriveImages(driveFolderUrl);
    const photos = store.upsertPhotos(
      session.id,
      driveFiles.map((file) => ({
        driveFileId: file.id,
        fileName: file.name,
        driveUrl: file.webContentLink,
        thumbnailUrl: file.thumbnailLink,
      })),
    );
    return res.status(201).json({ session, photos });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
});

router.get('/:sessionId', (req, res) => {
  const session = store.getSession(req.params.sessionId);
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  return res.json({ session, photos: store.listPhotosBySession(session.id) });
});

router.get('/:sessionId/selections', (req, res) => {
  return res.json({ selections: store.listSelections(req.params.sessionId) });
});

router.post('/:sessionId/selections', (req, res) => {
  const { photoId } = req.body as { photoId: string };
  if (!photoId) {
    return res.status(400).json({ message: 'photoId required' });
  }
  const selection = store.addSelection(req.params.sessionId, photoId);
  return res.status(201).json({ selection });
});

router.delete('/:sessionId/selections/:photoId', (req, res) => {
  const removed = store.removeSelection(req.params.sessionId, req.params.photoId);
  if (!removed) {
    return res.status(404).json({ message: 'Selection not found' });
  }
  return res.json({ removed });
});

router.post('/:sessionId/comments', (req, res) => {
  const { photoId, commentText } = req.body as { photoId: string; commentText: string };
  if (!photoId || !commentText) {
    return res.status(400).json({ message: 'photoId and commentText required' });
  }
  const comment = store.addComment(req.params.sessionId, photoId, commentText);
  return res.status(201).json({ comment });
});

router.get('/:sessionId/comments/:photoId', (req, res) => {
  const comments = store.listCommentsByPhoto(req.params.photoId);
  return res.json({ comments });
});

router.delete('/:sessionId/comments/:commentId', (req, res) => {
  const removed = store.removeComment(req.params.commentId);
  if (!removed) {
    return res.status(404).json({ message: 'Comment not found' });
  }
  return res.json({ removed });
});

export default router;
