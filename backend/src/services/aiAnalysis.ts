import { store } from '../models/store';

export const analyzeQuality = (photoId: string) => {
  const qualityScore = Math.floor(60 + Math.random() * 40);
  return store.updatePhotoAi(photoId, { qualityScore });
};

export const analyzeFaces = (photoId: string) => {
  const faceCount = Math.floor(Math.random() * 6);
  const redEyeDetected = Math.random() > 0.9;
  return store.updatePhotoAi(photoId, { faceCount, redEyeDetected });
};

export const analyzeScene = (photoId: string) => {
  const scenes = ['ceremony', 'reception', 'portrait', 'group', 'details', 'landscape', 'first-look'];
  const sceneType = scenes[Math.floor(Math.random() * scenes.length)];
  return store.updatePhotoAi(photoId, { sceneType });
};

export const analyzeTags = (photoId: string) => {
  const tags = ['smile', 'outdoor', 'indoor', 'group', 'couple', 'dance', 'ring', 'flowers'].filter(
    () => Math.random() > 0.5,
  );
  return store.updatePhotoAi(photoId, { tags });
};
