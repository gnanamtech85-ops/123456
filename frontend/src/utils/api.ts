export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const createSession = async (payload: {
  clientName: string;
  clientEmail?: string;
  driveFolderUrl: string;
}) => {
  const res = await fetch(`${API_BASE}/api/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Unable to create session');
  }
  return res.json();
};

export const validateDriveFolder = async (driveFolderUrl: string) => {
  const res = await fetch(`${API_BASE}/api/drive/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ driveFolderUrl }),
  });
  if (!res.ok) {
    throw new Error('Invalid drive link');
  }
  return res.json();
};

export const toggleSelection = async (sessionId: string, photoId: string, selected: boolean) => {
  if (selected) {
    return fetch(`${API_BASE}/api/sessions/${sessionId}/selections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ photoId }),
    }).then((res) => res.json());
  }
  return fetch(`${API_BASE}/api/sessions/${sessionId}/selections/${photoId}`, {
    method: 'DELETE',
  }).then((res) => res.json());
};

export const addComment = async (sessionId: string, photoId: string, commentText: string) => {
  const res = await fetch(`${API_BASE}/api/sessions/${sessionId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ photoId, commentText }),
  });
  if (!res.ok) {
    throw new Error('Unable to add comment');
  }
  return res.json();
};

export const adminLogin = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error('Invalid credentials');
  }
  return res.json();
};

export const adminFetchPhotos = async (token: string, params: string) => {
  const res = await fetch(`${API_BASE}/api/admin/photos${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error('Failed to fetch photos');
  }
  return res.json();
};

export const adminFetchSessions = async (token: string) => {
  const res = await fetch(`${API_BASE}/api/admin/sessions`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error('Failed to fetch sessions');
  }
  return res.json();
};
