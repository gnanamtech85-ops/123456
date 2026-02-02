import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

export interface GoogleDriveFile {
  id: string;
  name: string;
  webViewLink: string;
  webContentLink?: string;
  thumbnailLink?: string;
  mimeType: string;
}

export interface AIAnalysisResult {
  qualityScore: number;
  sharpnessScore?: number;
  exposureScore?: number;
  compositionScore?: number;
  sceneType?: string;
  sceneConfidence?: number;
  faceCount: number;
  tags?: string[];
  redEyeDetected: boolean;
}

export interface FaceDetectionResult {
  facePosition: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  confidence: number;
  isSmiling?: boolean;
  isBlinking?: boolean;
  emotions?: Record<string, number>;
  landmarks?: any;
}

export interface SceneType {
  type: 'ceremony' | 'reception' | 'portrait' | 'group' | 'landscape' | 'details' | 'first-look' | 'other';
  confidence: number;
}

export interface PhotoTag {
  tag: string;
  confidence: number;
}

export interface DownloadOptions {
  includeComments?: boolean;
  quality?: 'high' | 'medium' | 'low';
  minQualityScore?: number;
}
