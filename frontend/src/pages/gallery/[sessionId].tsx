import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { useGallery } from '../../hooks/useGallery';
import PhotoGrid from '../../components/PhotoGrid';
import PhotoViewer from '../../components/PhotoViewer';
import DownloadModal from '../../components/DownloadModal';
import AiFilters from '../../components/AiFilters';
import { addComment, API_BASE, toggleSelection } from '../../utils/api';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useSelections } from '../../hooks/useSelections';

const GalleryPage = () => {
  const router = useRouter();
  const { isDark, toggle } = useDarkMode();
  const sessionId = router.query.sessionId as string;
  const { session, photos, rawPhotos, selections, filter, setFilter } = useGallery(sessionId);
  const { refresh: refreshSelections } = useSelections(sessionId);
  const [viewerPhoto, setViewerPhoto] = useState<null | (typeof photos)[0]>(null);
  const [commentPhoto, setCommentPhoto] = useState<null | (typeof photos)[0]>(null);
  const [commentText, setCommentText] = useState('');
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const selectedCount = selections.size;
  const totalCount = rawPhotos.length;

  const handleSelect = async (photoId: string) => {
    await toggleSelection(sessionId, photoId, !selections.has(photoId));
    refreshSelections();
  };

  const handleCommentSubmit = async () => {
    if (!commentPhoto) return;
    await addComment(sessionId, commentPhoto.id, commentText);
    setCommentText('');
    setCommentPhoto(null);
  };

  const handleDownload = async (mode: string) => {
    setDownloadLoading(true);
    const endpoint =
      mode === 'all'
        ? 'download/all'
        : mode === 'with-comments'
          ? 'download/with-comments'
          : mode === 'by-quality'
            ? 'download/by-quality'
            : 'download/selected';
    const res = await fetch(`${API_BASE}/api/sessions/${sessionId}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: mode === 'by-quality' ? JSON.stringify({ minQuality: filter.quality || 80 }) : undefined,
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${session?.clientName || 'Client'}_${mode}_${new Date().toISOString().slice(0, 10)}.zip`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloadLoading(false);
    setDownloadOpen(false);
  };

  const suggested = useMemo(() => {
    return rawPhotos
      .filter((photo) => photo.ai.qualityScore > 85)
      .sort((a, b) => b.ai.qualityScore - a.ai.qualityScore)
      .slice(0, 6);
  }, [rawPhotos]);

  if (!sessionId) {
    return null;
  }

  if (!session && !rawPhotos.length) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <h1 className="text-2xl font-semibold">Loading gallery...</h1>
          <p className="mt-2 text-sm text-slate-300">Fetching your photos and AI insights.</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <h1 className="text-3xl font-semibold">Gallery not found</h1>
          <p className="mt-2 text-sm text-slate-300">The session link may have expired or is invalid.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-24 pt-6 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blush-500">Client Gallery</p>
            <h1 className="text-2xl font-semibold">{session.clientName}</h1>
            <p className="text-sm text-slate-500">
              {totalCount} photos · {selectedCount} selected
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDownloadOpen(true)}
              className="rounded-full bg-blush-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Download
            </button>
            <button
              onClick={toggle}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
            >
              {isDark ? 'Light' : 'Dark'} mode
            </button>
          </div>
        </header>

        <AiFilters filter={filter} onChange={setFilter} />

        <section>
          <h2 className="text-sm font-semibold text-slate-500">AI suggestions</h2>
          <div className="mt-3 flex gap-3 overflow-x-auto">
            {suggested.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setViewerPhoto(photo)}
                className="min-w-[180px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <img src={photo.thumbnailUrl} alt={photo.fileName} className="h-32 w-full object-cover" />
                <div className="p-2 text-xs font-semibold">{photo.fileName}</div>
              </button>
            ))}
          </div>
        </section>

        <PhotoGrid
          photos={photos}
          selections={selections}
          onSelect={handleSelect}
          onComment={(photo) => setCommentPhoto(photo)}
          onPreview={(photo) => setViewerPhoto(photo)}
        />
      </div>

      <PhotoViewer photos={rawPhotos} active={viewerPhoto} onClose={() => setViewerPhoto(null)} />

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        onDownload={handleDownload}
        loading={downloadLoading}
      />

      {commentPhoto && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 md:items-center">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-lg font-semibold">Add a note</h3>
            <p className="mt-1 text-xs text-slate-500">{commentPhoto.fileName}</p>
            <textarea
              value={commentText}
              onChange={(event) => setCommentText(event.target.value)}
              className="mt-4 h-28 w-full rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <div className="mt-4 flex items-center justify-end gap-3">
              <button
                onClick={() => setCommentPhoto(null)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleCommentSubmit}
                className="rounded-full bg-blush-500 px-4 py-2 text-xs font-semibold text-white"
              >
                Save comment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
