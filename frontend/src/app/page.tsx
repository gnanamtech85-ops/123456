'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaCamera, FaGoogle } from 'react-icons/fa';
import { sessionApi } from '@/lib/api';
import toast from 'react-hot-toast';

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    driveFolder: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.clientName || !formData.driveFolder) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await sessionApi.create(formData);
      toast.success('Session created successfully!');
      router.push(`/gallery/${response.data.sessionId}`);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create session');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-500 rounded-full mb-4">
              <FaCamera className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Wedding Photo Selection
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Select your favorite photos with AI-powered smart features
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  placeholder="John & Jane Doe"
                  className="w-full px-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Google Drive Folder Link *
                </label>
                <div className="relative">
                  <FaGoogle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={formData.driveFolder}
                    onChange={(e) => setFormData({ ...formData, driveFolder: e.target.value })}
                    placeholder="https://drive.google.com/drive/folders/..."
                    className="w-full pl-12 pr-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Paste the shareable link to your Google Drive folder containing the wedding photos
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-lg hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                {loading ? 'Creating Session...' : 'Start Selecting Photos'}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t dark:border-gray-700">
              <p className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4">
                Admin? Sign in to view all sessions
              </p>
              <button
                onClick={() => router.push('/admin/login')}
                className="w-full py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Admin Dashboard
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">📸</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Smart Gallery
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Swipe through photos with ease
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🤖</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                AI Powered
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Quality scoring & face detection
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">💾</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Easy Download
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Download selected photos instantly
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
