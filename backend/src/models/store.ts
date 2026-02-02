import { AiMetadata, AdminUser, ClientSession, Comment, Photo, Selection } from './types';
import { v4 as uuid } from 'uuid';
import bcrypt from 'bcryptjs';

const nowIso = () => new Date().toISOString();

const defaultAi = (): AiMetadata => ({
  qualityScore: Math.floor(70 + Math.random() * 30),
  sceneType: ['ceremony', 'reception', 'portrait', 'group', 'details', 'landscape'][Math.floor(Math.random() * 6)],
  faceCount: Math.floor(Math.random() * 5),
  tags: ['smile', 'outdoor', 'couple', 'family', 'dance'].filter(() => Math.random() > 0.5),
  redEyeDetected: Math.random() > 0.85,
});

const adminUser: AdminUser = {
  id: uuid(),
  email: 'admin@studio.test',
  passwordHash: bcrypt.hashSync('password123', 10),
  createdAt: nowIso(),
};

const sessions = new Map<string, ClientSession>();
const photos = new Map<string, Photo>();
const selections = new Map<string, Selection>();
const comments = new Map<string, Comment>();

export const store = {
  adminUser,
  sessions,
  photos,
  selections,
  comments,
  createSession: (session: Omit<ClientSession, 'id' | 'token' | 'createdAt'>) => {
    const id = uuid();
    const token = uuid();
    const newSession: ClientSession = {
      id,
      token,
      createdAt: nowIso(),
      ...session,
    };
    sessions.set(id, newSession);
    return newSession;
  },
  listSessions: () => Array.from(sessions.values()),
  getSession: (id: string) => sessions.get(id),
  getSessionByToken: (token: string) => Array.from(sessions.values()).find((session) => session.token === token),
  upsertPhotos: (sessionId: string, incoming: Omit<Photo, 'ai' | 'sessionId' | 'uploadedAt'>[]) => {
    const created: Photo[] = [];
    incoming.forEach((photo) => {
      const id = uuid();
      const entry: Photo = {
        ...photo,
        id,
        sessionId,
        uploadedAt: nowIso(),
        ai: defaultAi(),
      };
      photos.set(id, entry);
      created.push(entry);
    });
    return created;
  },
  listPhotosBySession: (sessionId: string) => Array.from(photos.values()).filter((photo) => photo.sessionId === sessionId),
  listPhotos: () => Array.from(photos.values()),
  updatePhotoAi: (photoId: string, ai: Partial<AiMetadata>) => {
    const photo = photos.get(photoId);
    if (!photo) return undefined;
    photo.ai = { ...photo.ai, ...ai };
    photos.set(photoId, photo);
    return photo;
  },
  addSelection: (sessionId: string, photoId: string) => {
    const id = uuid();
    const selection: Selection = { id, sessionId, photoId, createdAt: nowIso() };
    selections.set(id, selection);
    return selection;
  },
  removeSelection: (sessionId: string, photoId: string) => {
    const selectionEntry = Array.from(selections.values()).find(
      (selection) => selection.sessionId === sessionId && selection.photoId === photoId,
    );
    if (selectionEntry) {
      selections.delete(selectionEntry.id);
    }
    return selectionEntry;
  },
  listSelections: (sessionId: string) => Array.from(selections.values()).filter((selection) => selection.sessionId === sessionId),
  addComment: (sessionId: string, photoId: string, commentText: string) => {
    const id = uuid();
    const comment: Comment = {
      id,
      sessionId,
      photoId,
      commentText,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    comments.set(id, comment);
    return comment;
  },
  listCommentsByPhoto: (photoId: string) => Array.from(comments.values()).filter((comment) => comment.photoId === photoId),
  listCommentsBySession: (sessionId: string) => Array.from(comments.values()).filter((comment) => comment.sessionId === sessionId),
  removeComment: (commentId: string) => {
    const entry = comments.get(commentId);
    if (entry) {
      comments.delete(commentId);
    }
    return entry;
  },
};
