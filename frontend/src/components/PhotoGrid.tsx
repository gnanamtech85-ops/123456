import React from 'react';
import QualityBadge from './QualityBadge';
import FaceDetectionIndicator from './FaceDetectionIndicator';
import { ChatBubbleLeftEllipsisIcon, HeartIcon } from '@heroicons/react/24/solid';
import { GalleryPhoto } from '../hooks/useGallery';

type PhotoGridProps = {
  photos: GalleryPhoto[];
  selections: Set<string>;
  onSelect: (id: string) => void;
  onComment: (photo: GalleryPhoto) => void;
  onPreview: (photo: GalleryPhoto) => void;
};

const PhotoGrid = ({ photos, selections, onSelect, onComment, onPreview }: PhotoGridProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => {
        const selected = selections.has(photo.id);
        return (
          <div
            key={photo.id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
          >
            <button onClick={() => onPreview(photo)} className="block w-full">
              <img src={photo.thumbnailUrl} alt={photo.fileName} className="h-56 w-full object-cover" loading="lazy" />
            </button>
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{photo.fileName}</p>
                <QualityBadge score={photo.ai.qualityScore} />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="capitalize">{photo.ai.sceneType}</span>
                <FaceDetectionIndicator count={photo.ai.faceCount} redEyeDetected={photo.ai.redEyeDetected} />
              </div>
              <div className="flex flex-wrap gap-2">
                {photo.ai.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-[10px] uppercase text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => onSelect(photo.id)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition ${
                    selected
                      ? 'bg-blush-500 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <HeartIcon className="h-4 w-4" />
                  {selected ? 'Selected' : 'Select'}
                </button>
                <button
                  onClick={() => onComment(photo)}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blush-500"
                >
                  <ChatBubbleLeftEllipsisIcon className="h-4 w-4" />
                  Comment
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PhotoGrid;
