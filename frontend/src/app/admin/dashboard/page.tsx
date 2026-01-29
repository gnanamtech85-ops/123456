'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaDownload, FaSignOutAlt, FaSearch, FaChartBar } from 'react-icons/fa';
import { adminApi } from '@/lib/api';
import { Photo, ClientSession, Stats, FilterType, SortType, SceneType } from '@/types';
import PhotoGrid from '@/components/PhotoGrid';
import AiFilters from '@/components/AiFilters';
import ThemeToggle from '@/components/ThemeToggle';
import { triggerDownload } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [sessions, setSessions] = useState<ClientSession[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('default');
  const [scene, setScene] = useState<SceneType | 'all'>('all');
  const [minQuality, setMinQuality] = useState(0);
  const [selectedSession, setSelectedSession] = useState<string | undefined>(undefined);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    
    loadData();
  }, []);

  useEffect(() => {
    loadPhotos();
  }, [filter, sortBy, scene, minQuality, selectedSession]);

  const loadData = async () => {
    try {
      const [sessionsRes, statsRes] = await Promise.all([
        adminApi.getSessions(),
        adminApi.getStats(),
      ]);
      
      setSessions(sessionsRes.data);
      setStats(statsRes.data);
      await loadPhotos();
    } catch (error: any) {
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
      } else {
        toast.error('Failed to load data');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadPhotos = async () => {
    try {
      const params: any = {};
      
      if (filter !== 'all') {
        params.filter = filter;
      }
      if (sortBy !== 'default') {
        params.sortBy = sortBy;
      }
      if (scene !== 'all') {
        params.scene = scene;
      }
      if (minQuality > 0) {
        params.minQuality = minQuality;
      }
      if (selectedSession) {
        params.sessionId = selectedSession;
      }

      const response = await adminApi.getPhotos(params);
      setPhotos(response.data);
    } catch (error) {
      console.error('Failed to load photos:', error);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadPhotos();
      return;
    }

    try {
      const response = await adminApi.searchPhotos(searchQuery);
      setPhotos(response.data);
    } catch (error) {
      toast.error('Search failed');
    }
  };

  const handleExportSelections = () => {
    const url = adminApi.exportSelections();
    triggerDownload(url);
    toast.success('Export started');
  };

  const handleExportComments = () => {
    const url = adminApi.exportComments();
    triggerDownload(url);
    toast.success('Export started');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    router.push('/admin/login');
    toast.success('Logged out successfully');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Admin Dashboard
            </h1>
            
            <div className="flex items-center gap-3">
              <ThemeToggle />
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <FaSignOutAlt className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search photos..."
                className="flex-1 px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
              >
                <FaSearch className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleExportSelections}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                <FaDownload className="w-4 h-4" />
                Export Selections
              </button>
              
              <button
                onClick={handleExportComments}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                <FaDownload className="w-4 h-4" />
                Export Comments
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4">
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <FaChartBar className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Sessions</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.totalSessions}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <FaChartBar className="w-6 h-6 text-purple-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Photos</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.totalPhotos}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-pink-100 dark:bg-pink-900 rounded-lg">
                  <FaChartBar className="w-6 h-6 text-pink-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Selections</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.totalSelections}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                  <FaChartBar className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg Quality</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.averageQualityScore?.toFixed(0) || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Client Sessions
              </h3>
              <select
                value={selectedSession || ''}
                onChange={(e) => setSelectedSession(e.target.value || undefined)}
                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">All Sessions</option>
                {sessions.map((session) => (
                  <option key={session.id} value={session.id}>
                    {session.clientName}
                  </option>
                ))}
              </select>
            </div>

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

          <div className="lg:col-span-3">
            {photos.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No photos match your filters
                </p>
              </div>
            ) : (
              <PhotoGrid
                photos={photos}
                selectedPhotoIds={new Set(photos.filter(p => p.selections?.length).map(p => p.id))}
                onPhotoClick={() => {}}
                onSelect={() => {}}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
