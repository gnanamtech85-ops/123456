import React from 'react';

const options = [
  { id: 'selected', label: 'Download Selected' },
  { id: 'all', label: 'Download All' },
  { id: 'with-comments', label: 'Download with Comments' },
  { id: 'by-quality', label: 'Download High Quality' },
];

type DownloadModalProps = {
  open: boolean;
  onClose: () => void;
  onDownload: (id: string) => void;
  loading: boolean;
};

const DownloadModal = ({ open, onClose, onDownload, loading }: DownloadModalProps) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 md:items-center">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Download photos</h3>
          <button onClick={onClose} className="text-sm text-slate-500">
            Close
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => onDownload(option.id)}
              disabled={loading}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-medium transition hover:border-blush-500 hover:text-blush-500 disabled:opacity-60 dark:border-slate-700"
            >
              {option.label}
            </button>
          ))}
        </div>
        {loading && <p className="mt-4 text-xs text-slate-500">Preparing your download...</p>}
      </div>
    </div>
  );
};

export default DownloadModal;
