import axios from 'axios';
import { ClientSession, Photo, Selection, Comment, Admin, Stats } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string; admin: Admin }>('/api/auth/login', { email, password }),
  
  register: (email: string, password: string, name?: string) =>
    api.post<{ token: string; admin: Admin }>('/api/auth/register', { email, password, name }),
};

export const sessionApi = {
  create: (data: { clientName: string; clientEmail?: string; driveFolder: string }) =>
    api.post<{ sessionId: string; token: string; expiresAt: string; photoCount: number }>(
      '/api/sessions',
      data
    ),
  
  getById: (sessionId: string) =>
    api.get<ClientSession>(`/api/sessions/${sessionId}`),
  
  getByToken: (token: string) =>
    api.get<ClientSession>(`/api/sessions/token/${token}`),
};

export const selectionApi = {
  create: (sessionId: string, photoId: string) =>
    api.post<Selection>(`/api/sessions/${sessionId}/selections`, { photoId }),
  
  delete: (sessionId: string, photoId: string) =>
    api.delete(`/api/sessions/${sessionId}/selections/${photoId}`),
  
  getAll: (sessionId: string) =>
    api.get<Selection[]>(`/api/sessions/${sessionId}/selections`),
};

export const commentApi = {
  create: (sessionId: string, photoId: string, commentText: string) =>
    api.post<Comment>(`/api/sessions/${sessionId}/comments`, { photoId, commentText }),
  
  getForPhoto: (sessionId: string, photoId: string) =>
    api.get<Comment[]>(`/api/sessions/${sessionId}/comments/${photoId}`),
  
  delete: (sessionId: string, commentId: string) =>
    api.delete(`/api/sessions/${sessionId}/comments/${commentId}`),
};

export const downloadApi = {
  selected: (sessionId: string) =>
    `${API_URL}/api/sessions/${sessionId}/download/selected`,
  
  all: (sessionId: string) =>
    `${API_URL}/api/sessions/${sessionId}/download/all`,
  
  withComments: (sessionId: string) =>
    `${API_URL}/api/sessions/${sessionId}/download/with-comments`,
  
  byQuality: (sessionId: string, minQuality: number) =>
    `${API_URL}/api/sessions/${sessionId}/download/by-quality?minQuality=${minQuality}`,
};

export const aiApi = {
  analyzePhoto: (photoId: string) =>
    api.post(`/api/photos/${photoId}/analyze`),
  
  analyzeFaces: (photoId: string) =>
    api.post(`/api/photos/${photoId}/analyze-faces`),
  
  getAIData: (photoId: string) =>
    api.get(`/api/photos/${photoId}/ai-data`),
  
  batchAnalyze: (sessionId: string) =>
    api.post(`/api/photos/batch/${sessionId}`),
};

export const adminApi = {
  getPhotos: (params?: {
    filter?: string;
    sortBy?: string;
    sessionId?: string;
    scene?: string;
    minQuality?: number;
  }) =>
    api.get<Photo[]>('/api/admin/photos', { params }),
  
  searchPhotos: (query: string) =>
    api.get<Photo[]>('/api/admin/photos/search', { params: { q: query } }),
  
  getSessions: () =>
    api.get<ClientSession[]>('/api/admin/sessions'),
  
  getSessionDetails: (sessionId: string) =>
    api.get<ClientSession>(`/api/admin/sessions/${sessionId}`),
  
  exportSelections: () =>
    `${API_URL}/api/admin/export/selections`,
  
  exportComments: () =>
    `${API_URL}/api/admin/export/comments`,
  
  getStats: () =>
    api.get<Stats>('/api/admin/stats'),
};

export default api;
