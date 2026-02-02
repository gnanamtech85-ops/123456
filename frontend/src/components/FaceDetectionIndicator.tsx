'use client';

import { FaUser } from 'react-icons/fa';

interface FaceDetectionIndicatorProps {
  count: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function FaceDetectionIndicator({ count, size = 'md' }: FaceDetectionIndicatorProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  const iconSizes = {
    sm: 10,
    md: 14,
    lg: 16,
  };

  if (count === 0) return null;

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm ${sizeClasses[size]}`}
    >
      <FaUser size={iconSizes[size]} className="text-blue-500" />
      <span className="font-medium text-gray-700 dark:text-gray-300">
        {count}
      </span>
    </div>
  );
}
