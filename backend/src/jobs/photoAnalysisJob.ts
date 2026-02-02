import { store } from '../models/store';
import { analyzeFaces, analyzeQuality, analyzeScene, analyzeTags } from '../services/aiAnalysis';

export const runPhotoAnalysisBatch = (sessionId: string) => {
  const photos = store.listPhotosBySession(sessionId);
  photos.forEach((photo) => {
    analyzeFaces(photo.id);
    analyzeQuality(photo.id);
    analyzeScene(photo.id);
    analyzeTags(photo.id);
  });
  return { processed: photos.length };
};
