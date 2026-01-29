import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { ZipGenerationService } from '../services/zipGeneration';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();
const zipService = new ZipGenerationService();

export const downloadSelected = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = await prisma.clientSession.findUnique({
      where: { id: sessionId },
      include: {
        selections: {
          include: {
            photo: true,
          },
        },
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const fileIds = session.selections.map(s => s.photo.driveFileId);

    if (fileIds.length === 0) {
      throw new AppError('No photos selected', 400);
    }

    const fileName = `${session.clientName}_Selected_${new Date().toISOString().split('T')[0]}.zip`;

    await zipService.generateZip(res, fileIds, fileName);
  } catch (error) {
    throw error;
  }
};

export const downloadAll = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = await prisma.clientSession.findUnique({
      where: { id: sessionId },
      include: {
        photos: true,
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const fileIds = session.photos.map(p => p.driveFileId);
    const fileName = `${session.clientName}_All_${new Date().toISOString().split('T')[0]}.zip`;

    await zipService.generateZip(res, fileIds, fileName);
  } catch (error) {
    throw error;
  }
};

export const downloadWithComments = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = await prisma.clientSession.findUnique({
      where: { id: sessionId },
      include: {
        selections: {
          include: {
            photo: true,
          },
        },
        comments: true,
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const fileIds = session.selections.map(s => s.photo.driveFileId);

    if (fileIds.length === 0) {
      throw new AppError('No photos selected', 400);
    }

    const fileName = `${session.clientName}_Selected_WithComments_${new Date().toISOString().split('T')[0]}.zip`;

    await zipService.generateZip(res, fileIds, fileName, {
      comments: session.comments,
      selections: session.selections,
    });
  } catch (error) {
    throw error;
  }
};

export const downloadByQuality = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { minQuality = 70 } = req.query;

    const session = await prisma.clientSession.findUnique({
      where: { id: sessionId },
      include: {
        photos: {
          include: {
            aiData: true,
          },
        },
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const highQualityPhotos = session.photos.filter(
      p => p.aiData && p.aiData.qualityScore >= Number(minQuality)
    );

    if (highQualityPhotos.length === 0) {
      throw new AppError('No high-quality photos found', 400);
    }

    const fileIds = highQualityPhotos.map(p => p.driveFileId);
    const fileName = `${session.clientName}_HighQuality_${new Date().toISOString().split('T')[0]}.zip`;

    await zipService.generateZip(res, fileIds, fileName);
  } catch (error) {
    throw error;
  }
};
