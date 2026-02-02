import React, { useEffect, useMemo, useState } from 'react';
import { adminFetchPhotos, adminFetchSessions, API_BASE } from '../utils/api';
import QualityBadge from './QualityBadge';
import FaceDetectionIndicator from './FaceDetectionIndicator';

type AdminDashboardProps = {
  token: string;
};

type Session = {
  id: string;
  clientName: string;
  createdAt: string;
};

type Photo = {
  id: string;
  fileName: string;
  thumbnailUrl: string;
  ai: {
    qualityScore: number;
    sceneType: string;
    faceCount: number;
    tags: string[];
    redEyeDetected: boolean;
  };
};

const filters = [
  { label: 'All Photos', value: 'all' },
  { label: 'Selected Only', value: 'selected' },
  { label: 'Unselected Only', value: 'unselected' },
  { label: 'Commented Only', value: 'commented' },
  { label: 'High Quality', value: 'high-quality' },
];

const AdminDashboard = ({ token }: AdminDashboardProps) => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedSession, setSelectedSession] = useState<string>('');
  const [filter, setFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('quality');
  const [query, setQuery] = useState<string>('');
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    adminFetchSessions(token).then((data) => {
      setSessions(data.sessions || []);
      if (data.sessions?.[0]) {
        setSelectedSession(data.sessions[0].id);
      }
    });
  }, [token]);

  useEffect(() => {
    if (!selectedSession) return;
    const params = new URLSearchParams();
    if (filter !== 'all') params.append('filter', filter);
    if (sortBy) params.append('sortBy', sortBy);
    params.append('sessionId', selectedSession);
    adminFetchPhotos(token, `?${params.toString()}`).then((data) => setPhotos(data.photos || []));
  }, [filter, sortBy, selectedSession, token]);

  const filteredPhotos = useMemo(() => {
    if (!query) return photos;
    return photos.filter((photo) => photo.fileName.toLowerCase().includes(query.toLowerCase()));
  }, [photos, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow dark:bg-slate-900">
        <select
          value={selectedSession}
          onChange={(event) => setSelectedSession(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          {sessions.map((session) => (
            <option key={session.id} value={session.id}>
              {session.clientName}
            </option>
          ))}
        </select>
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          {filters.map((entry) => (
            <option key={entry.value} value={entry.value}>
              {entry.label}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="quality">Sort by Quality</option>
          <option value="faces">Sort by Faces</option>
          <option value="scene">Sort by Scene</option>
        </select>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by photo name"
          className="flex-1 rounded-lg border border-slate-200 bg-white p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
        <a
          href={`${API_BASE}/api/admin/export/selections?sessionId=${selectedSession}`}
          className="rounded-full bg-blush-500 px-4 py-2 text-xs font-semibold text-white"
        >
          Export CSV
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo) => (
          <div key={photo.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow dark:border-slate-800 dark:bg-slate-900">
            <img src={photo.thumbnailUrl} alt={photo.fileName} className="h-48 w-full rounded-xl object-cover" />
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{photo.fileName}</p>
                <QualityBadge score={photo.ai.qualityScore} />
              </div>
              <FaceDetectionIndicator count={photo.ai.faceCount} redEyeDetected={photo.ai.redEyeDetected} />
              <p className="text-xs capitalize text-slate-500">Scene: {photo.ai.sceneType}</p>
              <div className="flex flex-wrap gap-2">
                {photo.ai.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-[10px] uppercase text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
