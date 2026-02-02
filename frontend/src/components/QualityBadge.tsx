'use client';

import { getQualityLabel, getQualityColor } from '@/lib/utils';

interface QualityBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function QualityBadge({ score, size = 'md' }: QualityBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm ${sizeClasses[size]}`}
    >
      <span className={`font-semibold ${getQualityColor(score)}`}>
        {score}
      </span>
      <span className="text-gray-600 dark:text-gray-400">
        {getQualityLabel(score)}
      </span>
    </div>
  );
}
