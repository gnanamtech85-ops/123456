export interface Photo {
  id: string;
  driveFileId: string;
  fileName: string;
  driveUrl: string;
  thumbnailUrl: string | null;
  uploadedAt: string;
  sessionId: string;
  aiData?: PhotoAI;
  selections?: Selection[];
  comments?: Comment[];
}

export interface PhotoAI {
  id: string;
  photoId: string;
  qualityScore: number;
  sharpnessScore?: number;
  exposureScore?: number;
  compositionScore?: number;
  sceneType?: string;
  sceneConfidence?: number;
  faceCount: number;
  tags?: string[];
  redEyeDetected: boolean;
  processedAt: string;
}

export interface ClientSession {
  id: string;
  token: string;
  clientName: string;
  clientEmail: string | null;
  driveFolder: string;
  createdAt: string;
  expiresAt: string;
  photos: Photo[];
  selections?: Selection[];
  comments?: Comment[];
}

export interface Selection {
  id: string;
  photoId: string;
  sessionId: string;
  createdAt: string;
  photo?: Photo;
}

export interface Comment {
  id: string;
  photoId: string;
  sessionId: string;
  commentText: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  email: string;
  name: string | null;
}

export interface Stats {
  totalSessions: number;
  totalPhotos: number;
  totalSelections: number;
  totalComments: number;
  averageQualityScore: number;
  sceneDistribution: Array<{
    scene: string;
    count: number;
  }>;
}

export type SceneType = 'ceremony' | 'reception' | 'portrait' | 'group' | 'landscape' | 'details' | 'first-look' | 'other';
export type FilterType = 'all' | 'selected' | 'unselected' | 'commented' | 'high-quality';
export type SortType = 'default' | 'quality' | 'faces' | 'scene';
