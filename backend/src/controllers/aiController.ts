import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AIAnalysisService } from '../services/aiAnalysis';
import { GoogleDriveService } from '../services/googleDrive';
import { FaceDetectionService } from '../services/faceDetection';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();
const aiService = new AIAnalysisService();
const driveService = new GoogleDriveService();
const faceService = new FaceDetectionService();

export const analyzePhoto = async (req: Request, res: Response) => {
  try {
    const { photoId } = req.params;

    const photo = await prisma.photo.findUnique({
      where: { id: photoId },
    });

    if (!photo) {
      throw new AppError('Photo not found', 404);
    }

    const existingAI = await prisma.photoAI.findUnique({
      where: { photoId },
    });

    if (existingAI) {
      return res.json(existingAI);
    }

    const imageBuffer = await driveService.downloadFile(photo.driveFileId);
    const analysisResult = await aiService.analyzePhoto(imageBuffer);

    const aiData = await prisma.photoAI.create({
      data: {
        photoId,
        qualityScore: analysisResult.qualityScore,
        sharpnessScore: analysisResult.sharpnessScore,
        exposureScore: analysisResult.exposureScore,
        compositionScore: analysisResult.compositionScore,
        sceneType: analysisResult.sceneType,
        sceneConfidence: analysisResult.sceneConfidence,
        faceCount: analysisResult.faceCount,
        tags: analysisResult.tags,
        redEyeDetected: analysisResult.redEyeDetected,
      },
    });

    res.json(aiData);
  } catch (error) {
    throw error;
  }
};

export const analyzeFaces = async (req: Request, res: Response) => {
  try {
    const { photoId } = req.params;

    const photo = await prisma.photo.findUnique({
      where: { id: photoId },
    });

    if (!photo) {
      throw new AppError('Photo not found', 404);
    }

    const imageBuffer = await driveService.downloadFile(photo.driveFileId);
    const faces = await faceService.detectFaces(imageBuffer);

    await prisma.faceData.deleteMany({
      where: { photoId },
    });

    const faceData = await prisma.faceData.createMany({
      data: faces.map(face => ({
        photoId,
        facePosition: face.facePosition,
        confidence: face.confidence,
        isSmiling: face.isSmiling,
        isBlinking: face.isBlinking,
        emotions: face.emotions,
        landmarks: face.landmarks,
      })),
    });

    res.json({ count: faces.length, faces });
  } catch (error) {
    throw error;
  }
};

export const getAIData = async (req: Request, res: Response) => {
  try {
    const { photoId } = req.params;

    const aiData = await prisma.photoAI.findUnique({
      where: { photoId },
    });

    if (!aiData) {
      throw new AppError('AI data not found', 404);
    }

    res.json(aiData);
  } catch (error) {
    throw error;
  }
};

export const batchAnalyze = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const photos = await prisma.photo.findMany({
      where: { sessionId },
      include: {
        aiData: true,
      },
    });

    const photosToAnalyze = photos.filter(p => !p.aiData);

    res.json({
      message: `Started analyzing ${photosToAnalyze.length} photos`,
      total: photos.length,
      remaining: photosToAnalyze.length,
    });

    setTimeout(async () => {
      for (const photo of photosToAnalyze) {
        try {
          const imageBuffer = await driveService.downloadFile(photo.driveFileId);
          const analysisResult = await aiService.analyzePhoto(imageBuffer);

          await prisma.photoAI.create({
            data: {
              photoId: photo.id,
              qualityScore: analysisResult.qualityScore,
              sharpnessScore: analysisResult.sharpnessScore,
              exposureScore: analysisResult.exposureScore,
              compositionScore: analysisResult.compositionScore,
              sceneType: analysisResult.sceneType,
              sceneConfidence: analysisResult.sceneConfidence,
              faceCount: analysisResult.faceCount,
              tags: analysisResult.tags,
              redEyeDetected: analysisResult.redEyeDetected,
            },
          });
        } catch (error) {
          console.error(`Failed to analyze photo ${photo.id}:`, error);
        }
      }
    }, 100);
  } catch (error) {
    throw error;
  }
};
