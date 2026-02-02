export type AiMetadata = {
  qualityScore: number;
  sceneType: string;
  faceCount: number;
  tags: string[];
  redEyeDetected: boolean;
};

export type Photo = {
  id: string;
  driveFileId: string;
  sessionId: string;
  fileName: string;
  driveUrl: string;
  thumbnailUrl: string;
  uploadedAt: string;
  ai: AiMetadata;
};

export type Selection = {
  id: string;
  sessionId: string;
  photoId: string;
  createdAt: string;
};

export type Comment = {
  id: string;
  sessionId: string;
  photoId: string;
  commentText: string;
  createdAt: string;
  updatedAt: string;
};

export type ClientSession = {
  id: string;
  token: string;
  clientName: string;
  clientEmail?: string;
  driveFolder: string;
  createdAt: string;
  expiresAt: string;
};

export type AdminUser = {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};
