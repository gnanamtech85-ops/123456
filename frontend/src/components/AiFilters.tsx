import React from 'react';

type FilterState = {
  scene: string;
  quality: number;
  faces: number;
  tags: string;
  sortBy: string;
  onlySelected: boolean;
};

type AiFiltersProps = {
  filter: FilterState;
  onChange: (next: FilterState) => void;
};

const AiFilters = ({ filter, onChange }: AiFiltersProps) => {
  return (
    <div className="grid gap-3 rounded-2xl bg-white/80 p-4 shadow-md backdrop-blur dark:bg-slate-900/80">
      <div className="flex flex-wrap gap-2">
        {['all', 'ceremony', 'reception', 'portrait', 'group', 'details', 'landscape', 'first-look'].map((scene) => (
          <button
            key={scene}
            onClick={() => onChange({ ...filter, scene })}
            className={`rounded-full px-3 py-1 text-xs capitalize transition ${
              filter.scene === scene
                ? 'bg-blush-500 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {scene}
          </button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-200">
          Min Quality
          <input
            type="range"
            min={0}
            max={100}
            value={filter.quality}
            onChange={(event) => onChange({ ...filter, quality: Number(event.target.value) })}
            className="mt-2 w-full"
          />
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-200">
          Faces
          <select
            value={filter.faces}
            onChange={(event) => onChange({ ...filter, faces: Number(event.target.value) })}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-2 text-xs dark:border-slate-700 dark:bg-slate-950"
          >
            {[0, 1, 2, 3, 4].map((count) => (
              <option key={count} value={count}>
                {count === 0 ? 'Any' : `${count}+`}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-200">
          Smart Sort
          <select
            value={filter.sortBy}
            onChange={(event) => onChange({ ...filter, sortBy: event.target.value })}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-2 text-xs dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="default">Default</option>
            <option value="quality">Quality</option>
            <option value="faces">Faces</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-200">
          Tag
          <select
            value={filter.tags}
            onChange={(event) => onChange({ ...filter, tags: event.target.value })}
            className="ml-2 rounded-lg border border-slate-200 bg-white p-2 text-xs dark:border-slate-700 dark:bg-slate-950"
          >
            {['all', 'smile', 'outdoor', 'indoor', 'group', 'couple', 'dance', 'ring', 'flowers'].map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-200">
          <input
            type="checkbox"
            checked={filter.onlySelected}
            onChange={(event) => onChange({ ...filter, onlySelected: event.target.checked })}
          />
          Selected only
        </label>
      </div>
    </div>
  );
};

export default AiFilters;
