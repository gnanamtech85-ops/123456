import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { GalleryPhoto } from '../hooks/useGallery';
import QualityBadge from './QualityBadge';
import FaceDetectionIndicator from './FaceDetectionIndicator';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

type PhotoViewerProps = {
  photos: GalleryPhoto[];
  active: GalleryPhoto | null;
  onClose: () => void;
};

const PhotoViewer = ({ photos, active, onClose }: PhotoViewerProps) => {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (active) {
      const activeIndex = photos.findIndex((photo) => photo.id === active.id);
      setIndex(activeIndex >= 0 ? activeIndex : 0);
      setZoom(1);
    }
  }, [active, photos]);

  const current = photos[index];

  if (!active || !current) return null;

  const handleSwipe = (direction: number) => {
    setIndex((prev) => clamp(prev + direction, 0, photos.length - 1));
    setZoom(1);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col bg-black/90"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex items-center justify-between p-4 text-white">
          <button onClick={onClose} className="flex items-center gap-2 text-sm">
            <XMarkIcon className="h-5 w-5" /> Close
          </button>
          <div className="flex items-center gap-3">
            <QualityBadge score={current.ai.qualityScore} />
            <FaceDetectionIndicator count={current.ai.faceCount} redEyeDetected={current.ai.redEyeDetected} />
          </div>
        </div>
        <div className="relative flex flex-1 items-center justify-center">
          <button
            onClick={() => handleSwipe(-1)}
            className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white md:block"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <motion.img
            key={current.id}
            src={current.driveUrl}
            alt={current.fileName}
            className="max-h-[80vh] w-auto rounded-2xl object-contain"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 120) handleSwipe(-1);
              if (info.offset.x < -120) handleSwipe(1);
            }}
            onDoubleClick={() => setZoom((prev) => (prev > 1 ? 1 : 2))}
            style={{ transform: `scale(${zoom})` }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
          />
          <button
            onClick={() => handleSwipe(1)}
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white md:block"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-3 p-4 text-xs text-slate-200">
          <span className="capitalize">{current.ai.sceneType}</span>
          <span>•</span>
          <span>{current.fileName}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PhotoViewer;
