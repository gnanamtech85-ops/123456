'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaRegHeart, FaComment, FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import { Photo } from '@/types';
import QualityBadge from './QualityBadge';
import FaceDetectionIndicator from './FaceDetectionIndicator';
import SceneBadge from './SceneBadge';
import { useSwipe, usePinchZoom } from '@/hooks/useGesture';
import toast from 'react-hot-toast';

interface PhotoViewerProps {
  photos: Photo[];
  currentIndex: number;
  selectedPhotoIds: Set<string>;
  onClose: () => void;
  onSelect: (photoId: string) => void;
  onComment: (photoId: string) => void;
  onNavigate: (index: number) => void;
}

export default function PhotoViewer({
  photos,
  currentIndex,
  selectedPhotoIds,
  onClose,
  onSelect,
  onComment,
  onNavigate,
}: PhotoViewerProps) {
  const [direction, setDirection] = useState(0);
  const currentPhoto = photos[currentIndex];
  
  const { bind: swipeBind } = useSwipe({
    onSwipeLeft: () => handleNext(),
    onSwipeRight: () => handlePrev(),
    threshold: 50,
  });

  const { bind: zoomBind, scale, offset, reset } = usePinchZoom();

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      onNavigate(currentIndex - 1);
      reset();
    }
  };

  const handleNext = () => {
    if (currentIndex < photos.length - 1) {
      setDirection(1);
      onNavigate(currentIndex + 1);
      reset();
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'Escape') onClose();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const handleDoubleClick = () => {
    if (scale > 1) {
      reset();
    } else {
      toast.success('Pinch to zoom');
    }
  };

  const isSelected = selectedPhotoIds.has(currentPhoto.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black"
    >
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/70 to-transparent">
        <div className="flex items-center gap-3">
          {currentPhoto.aiData && (
            <>
              <QualityBadge score={currentPhoto.aiData.qualityScore} />
              <FaceDetectionIndicator count={currentPhoto.aiData.faceCount} />
              {currentPhoto.aiData.sceneType && (
                <SceneBadge sceneType={currentPhoto.aiData.sceneType as any} />
              )}
            </>
          )}
        </div>
        
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <FaTimes className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-t from-black/70 to-transparent">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onSelect(currentPhoto.id)}
            className={`p-3 rounded-full transition-all ${
              isSelected
                ? 'bg-pink-500 text-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isSelected ? (
              <FaHeart className="w-6 h-6" />
            ) : (
              <FaRegHeart className="w-6 h-6" />
            )}
          </button>
          
          <button
            onClick={() => onComment(currentPhoto.id)}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <FaComment className="w-6 h-6" />
          </button>
        </div>

        <span className="text-white text-lg font-medium">
          {currentIndex + 1} / {photos.length}
        </span>
      </div>

      {currentIndex > 0 && (
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <FaChevronLeft className="w-6 h-6 text-white" />
        </button>
      )}

      {currentIndex < photos.length - 1 && (
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <FaChevronRight className="w-6 h-6 text-white" />
        </button>
      )}

      <div
        className="w-full h-full flex items-center justify-center overflow-hidden"
        {...swipeBind()}
        {...zoomBind()}
        onDoubleClick={handleDoubleClick}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={currentPhoto.id}
            src={currentPhoto.thumbnailUrl || currentPhoto.driveUrl}
            alt={currentPhoto.fileName}
            custom={direction}
            initial={{ x: direction > 0 ? 1000 : -1000, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? -1000 : 1000, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              transform: `scale(${scale}) translate(${offset.x}px, ${offset.y}px)`,
            }}
            className="max-w-full max-h-full object-contain select-none"
            draggable={false}
          />
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
