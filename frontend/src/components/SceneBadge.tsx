'use client';

import { SceneType } from '@/types';

interface SceneBadgeProps {
  sceneType: SceneType;
  size?: 'sm' | 'md' | 'lg';
}

const sceneColors: Record<SceneType, string> = {
  ceremony: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  reception: 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300',
  portrait: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  group: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  landscape: 'bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300',
  details: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  'first-look': 'bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300',
  other: 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300',
};

export default function SceneBadge({ sceneType, size = 'md' }: SceneBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <span
      className={`inline-block rounded-full font-medium ${sceneColors[sceneType]} ${sizeClasses[size]}`}
    >
      {sceneType.replace('-', ' ')}
    </span>
  );
}
