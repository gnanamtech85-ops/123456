'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { FaDownload, FaFilter } from 'react-icons/fa';
import { sessionApi, selectionApi, commentApi, aiApi } from '@/lib/api';
import { Photo, Comment, FilterType, SortType, SceneType } from '@/types';
import PhotoViewer from '@/components/PhotoViewer';
import PhotoGrid from '@/components/PhotoGrid';
import CommentModal from '@/components/CommentModal';
import DownloadModal from '@/components/DownloadModal';
import AiFilters from '@/components/AiFilters';
import ThemeToggle from '@/components/ThemeToggle';
import toast from 'react-hot-toast';

export default function GalleryPage() {
  const params = useParams();
  const sessionId = params.sessionId as string;

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>([]);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [commentModalPhoto, setCommentModalPhoto] = useState<Photo | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('default');
  const [scene, setScene] = useState<SceneType | 'all'>('all');
  const [minQuality, setMinQuality] = useState(0);

  useEffect(() => {
    loadSession();
  }, [sessionId]);

  useEffect(() => {
    applyFilters();
  }, [photos, filter, sortBy, scene, minQuality, selectedPhotoIds]);

  const loadSession = async () => {
    try {
      const response = await sessionApi.getById(sessionId);
      setPhotos(response.data.photos);
      
      const selected = new Set(
        response.data.selections?.map((s) => s.photoId) || []
      );
      setSelectedPhotoIds(selected);

      aiApi.batchAnalyze(sessionId).catch(console.error);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to load session');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...photos];

    if (filter === 'selected') {
      filtered = filtered.filter((p) => selectedPhotoIds.has(p.id));
    } else if (filter === 'unselected') {
      filtered = filtered.filter((p) => !selectedPhotoIds.has(p.id));
    } else if (filter === 'commented') {
      filtered = filtered.filter((p) => p.comments && p.comments.length > 0);
    } else if (filter === 'high-quality') {
      filtered = filtered.filter((p) => p.aiData && p.aiData.qualityScore >= 70);
    }

    if (scene !== 'all') {
      filtered = filtered.filter((p) => p.aiData?.sceneType === scene);
    }

    if (minQuality > 0) {
      filtered = filtered.filter(
        (p) => p.aiData && p.aiData.qualityScore >= minQuality
      );
    }

    if (sortBy === 'quality') {
      filtered.sort((a, b) => 
        (b.aiData?.qualityScore || 0) - (a.aiData?.qualityScore || 0)
      );
    } else if (sortBy === 'faces') {
      filtered.sort((a, b) => 
        (b.aiData?.faceCount || 0) - (a.aiData?.faceCount || 0)
      );
    }

    setFilteredPhotos(filtered);
  };

  const handleSelect = async (photoId: string) => {
    const newSelected = new Set(selectedPhotoIds);
    
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
      try {
        await selectionApi.delete(sessionId, photoId);
        toast.success('Photo unselected');
      } catch (error) {
        console.error('Failed to delete selection:', error);
      }
    } else {
      newSelected.add(photoId);
      try {
        await selectionApi.create(sessionId, photoId);
        toast.success('Photo selected');
      } catch (error) {
        console.error('Failed to create selection:', error);
      }
    }
    
    setSelectedPhotoIds(newSelected);
  };

  const handleComment = (photoId: string) => {
    const photo = photos.find((p) => p.id === photoId);
    if (photo) {
      setCommentModalPhoto(photo);
    }
  };

  const handleSubmitComment = async (commentText: string) => {
    if (!commentModalPhoto) return;

    try {
      await commentApi.create(sessionId, commentModalPhoto.id, commentText);
      toast.success('Comment added');
      await loadSession();
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading gallery...</p>
        </div>
      </div>
    );
  }

  const hasComments = photos.some((p) => p.comments && p.comments.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Photo Gallery
            </h1>
            
            <div className="flex items-center gap-3">
              <ThemeToggle />
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <FaFilter className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              
              <button
                onClick={() => setDownloadModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
              >
                <FaDownload className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-6 text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Total: <strong>{filteredPhotos.length}</strong>
            </span>
            <span className="text-gray-600 dark:text-gray-400">
              Selected: <strong className="text-pink-500">{selectedPhotoIds.size}</strong>
            </span>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4">
        {showFilters && (
          <div className="mb-6 max-w-md">
            <AiFilters
              filter={filter}
              sortBy={sortBy}
              scene={scene}
              minQuality={minQuality}
              onFilterChange={setFilter}
              onSortChange={setSortBy}
              onSceneChange={setScene}
              onQualityChange={setMinQuality}
            />
          </div>
        )}

        {filteredPhotos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No photos match your filters
            </p>
          </div>
        ) : (
          <PhotoGrid
            photos={filteredPhotos}
            selectedPhotoIds={selectedPhotoIds}
            onPhotoClick={setViewerIndex}
            onSelect={handleSelect}
          />
        )}
      </div>

      {viewerIndex !== null && (
        <PhotoViewer
          photos={filteredPhotos}
          currentIndex={viewerIndex}
          selectedPhotoIds={selectedPhotoIds}
          onClose={() => setViewerIndex(null)}
          onSelect={handleSelect}
          onComment={handleComment}
          onNavigate={setViewerIndex}
        />
      )}

      {commentModalPhoto && (
        <CommentModal
          photo={commentModalPhoto}
          comments={commentModalPhoto.comments || []}
          onClose={() => setCommentModalPhoto(null)}
          onSubmit={handleSubmitComment}
        />
      )}

      {downloadModalOpen && (
        <DownloadModal
          sessionId={sessionId}
          selectedCount={selectedPhotoIds.size}
          totalCount={photos.length}
          hasComments={hasComments}
          onClose={() => setDownloadModalOpen(false)}
        />
      )}
    </div>
  );
}
