'use client';

import { motion } from 'framer-motion';
import { FaTimes, FaDownload, FaHeart, FaImages, FaComments, FaStar } from 'react-icons/fa';
import { triggerDownload } from '@/lib/utils';
import toast from 'react-hot-toast';

interface DownloadModalProps {
  sessionId: string;
  selectedCount: number;
  totalCount: number;
  hasComments: boolean;
  onClose: () => void;
}

export default function DownloadModal({
  sessionId,
  selectedCount,
  totalCount,
  hasComments,
  onClose,
}: DownloadModalProps) {
  const handleDownload = (type: 'selected' | 'all' | 'with-comments' | 'high-quality') => {
    let url = '';
    
    switch (type) {
      case 'selected':
        if (selectedCount === 0) {
          toast.error('No photos selected');
          return;
        }
        url = `${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${sessionId}/download/selected`;
        break;
      case 'all':
        url = `${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${sessionId}/download/all`;
        break;
      case 'with-comments':
        if (selectedCount === 0) {
          toast.error('No photos selected');
          return;
        }
        url = `${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${sessionId}/download/with-comments`;
        break;
      case 'high-quality':
        url = `${process.env.NEXT_PUBLIC_API_URL}/api/sessions/${sessionId}/download/by-quality?minQuality=70`;
        break;
    }

    toast.loading('Preparing download...', { duration: 2000 });
    triggerDownload(url);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Download Photos
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FaTimes className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          <button
            onClick={() => handleDownload('selected')}
            disabled={selectedCount === 0}
            className="w-full flex items-center gap-3 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaHeart className="w-6 h-6 text-pink-500" />
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900 dark:text-white">
                Selected Photos
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {selectedCount} photos
              </p>
            </div>
            <FaDownload className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={() => handleDownload('all')}
            className="w-full flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <FaImages className="w-6 h-6 text-blue-500" />
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900 dark:text-white">
                All Photos
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {totalCount} photos
              </p>
            </div>
            <FaDownload className="w-5 h-5 text-gray-400" />
          </button>

          {hasComments && (
            <button
              onClick={() => handleDownload('with-comments')}
              disabled={selectedCount === 0}
              className="w-full flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaComments className="w-6 h-6 text-green-500" />
              <div className="flex-1 text-left">
                <p className="font-medium text-gray-900 dark:text-white">
                  Selected with Comments
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Includes comment file
                </p>
              </div>
              <FaDownload className="w-5 h-5 text-gray-400" />
            </button>
          )}

          <button
            onClick={() => handleDownload('high-quality')}
            className="w-full flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
          >
            <FaStar className="w-6 h-6 text-yellow-500" />
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900 dark:text-white">
                High Quality Only
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Quality score ≥ 70
              </p>
            </div>
            <FaDownload className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
