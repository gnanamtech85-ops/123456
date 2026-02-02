import { useEffect, useMemo, useState } from 'react';
import useSWR from 'swr';
import { API_BASE, fetcher } from '../utils/api';

export type GalleryPhoto = {
  id: string;
  fileName: string;
  driveUrl: string;
  thumbnailUrl: string;
  ai: {
    qualityScore: number;
    sceneType: string;
    faceCount: number;
    tags: string[];
    redEyeDetected: boolean;
  };
};

export const useGallery = (sessionId: string) => {
  const { data, error, mutate } = useSWR(
    sessionId ? `${API_BASE}/api/sessions/${sessionId}` : null,
    fetcher,
  );
  const { data: selectionsData } = useSWR(
    sessionId ? `${API_BASE}/api/sessions/${sessionId}/selections` : null,
    fetcher,
  );
  const [filter, setFilter] = useState({
    scene: 'all',
    quality: 0,
    faces: 0,
    tags: 'all',
    sortBy: 'default',
    onlySelected: false,
  });

  const photos: GalleryPhoto[] = data?.photos || [];
  const selections = new Set((selectionsData?.selections || []).map((sel: { photoId: string }) => sel.photoId));

  const filteredPhotos = useMemo(() => {
    let output = [...photos];
    if (filter.scene !== 'all') {
      output = output.filter((photo) => photo.ai.sceneType === filter.scene);
    }
    if (filter.quality > 0) {
      output = output.filter((photo) => photo.ai.qualityScore >= filter.quality);
    }
    if (filter.faces > 0) {
      output = output.filter((photo) => photo.ai.faceCount >= filter.faces);
    }
    if (filter.tags !== 'all') {
      output = output.filter((photo) => photo.ai.tags.includes(filter.tags));
    }
    if (filter.onlySelected) {
      output = output.filter((photo) => selections.has(photo.id));
    }
    if (filter.sortBy === 'quality') {
      output.sort((a, b) => b.ai.qualityScore - a.ai.qualityScore);
    }
    if (filter.sortBy === 'faces') {
      output.sort((a, b) => b.ai.faceCount - a.ai.faceCount);
    }
    return output;
  }, [filter, photos, selections]);

  useEffect(() => {
    if (!sessionId) return;
    fetch(`${API_BASE}/api/background/sessions/${sessionId}/analyze`, { method: 'POST' }).catch(() => undefined);
  }, [sessionId]);

  return {
    session: data?.session,
    photos: filteredPhotos,
    rawPhotos: photos,
    selections,
    loading: !data && !error,
    error,
    filter,
    setFilter,
    refresh: mutate,
  };
};
