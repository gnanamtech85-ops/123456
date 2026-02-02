'use client';

import { Photo } from '@/types';
import { FaHeart, FaComment } from 'react-icons/fa';
import QualityBadge from './QualityBadge';
import FaceDetectionIndicator from './FaceDetectionIndicator';
import SceneBadge from './SceneBadge';

interface PhotoGridProps {
  photos: Photo[];
  selectedPhotoIds: Set<string>;
  onPhotoClick: (index: number) => void;
  onSelect: (photoId: string) => void;
}

export default function PhotoGrid({
  photos,
  selectedPhotoIds,
  onPhotoClick,
  onSelect,
}: PhotoGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4">
      {photos.map((photo, index) => {
        const isSelected = selectedPhotoIds.has(photo.id);
        const hasComments = photo.comments && photo.comments.length > 0;

        return (
          <div
            key={photo.id}
            className="relative group aspect-square rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800 cursor-pointer"
          >
            <img
              src={photo.thumbnailUrl || photo.driveUrl}
              alt={photo.fileName}
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
              onClick={() => onPhotoClick(index)}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="absolute top-2 left-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {photo.aiData && (
                <>
                  <QualityBadge score={photo.aiData.qualityScore} size="sm" />
                  <FaceDetectionIndicator count={photo.aiData.faceCount} size="sm" />
                </>
              )}
            </div>

            {photo.aiData?.sceneType && (
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <SceneBadge sceneType={photo.aiData.sceneType as any} size="sm" />
              </div>
            )}

            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {hasComments && (
                  <div className="p-1.5 rounded-full bg-white/90 dark:bg-gray-800/90">
                    <FaComment className="w-3 h-3 text-blue-500" />
                  </div>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(photo.id);
                }}
                className={`p-2 rounded-full transition-all ${
                  isSelected
                    ? 'bg-pink-500 text-white scale-110'
                    : 'bg-white/90 dark:bg-gray-800/90 text-gray-600 hover:scale-110'
                }`}
              >
                <FaHeart className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
