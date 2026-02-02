import { Router } from 'express';
import { store } from '../models/store';
import { analyzeFaces, analyzeQuality, analyzeScene, analyzeTags } from '../services/aiAnalysis';

const router = Router();

router.post('/photos/:photoId/analyze-faces', (req, res) => {
  const updated = analyzeFaces(req.params.photoId);
  if (!updated) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ photo: updated });
});

router.get('/photos/:photoId/faces', (req, res) => {
  const photo = store.listPhotos().find((entry) => entry.id === req.params.photoId);
  if (!photo) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ faceCount: photo.ai.faceCount, redEyeDetected: photo.ai.redEyeDetected });
});

router.post('/photos/:photoId/analyze-quality', (req, res) => {
  const updated = analyzeQuality(req.params.photoId);
  if (!updated) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ photo: updated });
});

router.get('/photos/:photoId/quality', (req, res) => {
  const photo = store.listPhotos().find((entry) => entry.id === req.params.photoId);
  if (!photo) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ qualityScore: photo.ai.qualityScore });
});

router.post('/photos/:photoId/analyze-scene', (req, res) => {
  const updated = analyzeScene(req.params.photoId);
  if (!updated) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ photo: updated });
});

router.get('/photos/:photoId/scene', (req, res) => {
  const photo = store.listPhotos().find((entry) => entry.id === req.params.photoId);
  if (!photo) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ sceneType: photo.ai.sceneType });
});

router.post('/photos/:photoId/analyze-tags', (req, res) => {
  const updated = analyzeTags(req.params.photoId);
  if (!updated) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ photo: updated });
});

router.get('/photos/:photoId/tags', (req, res) => {
  const photo = store.listPhotos().find((entry) => entry.id === req.params.photoId);
  if (!photo) return res.status(404).json({ message: 'Photo not found' });
  return res.json({ tags: photo.ai.tags });
});

export default router;
