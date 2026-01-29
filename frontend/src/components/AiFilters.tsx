'use client';

import { FilterType, SortType, SceneType } from '@/types';

interface AiFiltersProps {
  filter: FilterType;
  sortBy: SortType;
  scene: SceneType | 'all';
  minQuality: number;
  onFilterChange: (filter: FilterType) => void;
  onSortChange: (sort: SortType) => void;
  onSceneChange: (scene: SceneType | 'all') => void;
  onQualityChange: (quality: number) => void;
}

export default function AiFilters({
  filter,
  sortBy,
  scene,
  minQuality,
  onFilterChange,
  onSortChange,
  onSceneChange,
  onQualityChange,
}: AiFiltersProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Filter
        </label>
        <select
          value={filter}
          onChange={(e) => onFilterChange(e.target.value as FilterType)}
          className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="all">All Photos</option>
          <option value="selected">Selected Only</option>
          <option value="unselected">Unselected Only</option>
          <option value="commented">With Comments</option>
          <option value="high-quality">High Quality (≥70)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="default">Default</option>
          <option value="quality">Quality Score</option>
          <option value="faces">Face Count</option>
          <option value="scene">Scene Type</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Scene Type
        </label>
        <select
          value={scene}
          onChange={(e) => onSceneChange(e.target.value as SceneType | 'all')}
          className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="all">All Scenes</option>
          <option value="ceremony">Ceremony</option>
          <option value="reception">Reception</option>
          <option value="portrait">Portrait</option>
          <option value="group">Group</option>
          <option value="landscape">Landscape</option>
          <option value="details">Details</option>
          <option value="first-look">First Look</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Min Quality: {minQuality}
        </label>
        <input
          type="range"
          min="0"
          max="100"
          step="10"
          value={minQuality}
          onChange={(e) => onQualityChange(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}
