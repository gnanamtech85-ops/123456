import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { createObjectCsvWriter } from 'csv-writer';
import { AppError } from '../middleware/errorHandler';
import path from 'path';
import fs from 'fs';

const prisma = new PrismaClient();

export const getPhotos = async (req: Request, res: Response) => {
  try {
    const { filter, sortBy, sessionId, scene, minQuality } = req.query;

    let where: any = {};
    
    if (sessionId) {
      where.sessionId = sessionId as string;
    }

    if (filter === 'selected') {
      where.selections = {
        some: {},
      };
    } else if (filter === 'unselected') {
      where.selections = {
        none: {},
      };
    } else if (filter === 'commented') {
      where.comments = {
        some: {},
      };
    }

    if (scene) {
      where.aiData = {
        sceneType: scene as string,
      };
    }

    if (minQuality) {
      where.aiData = {
        ...where.aiData,
        qualityScore: {
          gte: Number(minQuality),
        },
      };
    }

    let orderBy: any = { uploadedAt: 'desc' };

    if (sortBy === 'quality') {
      orderBy = {
        aiData: {
          qualityScore: 'desc',
        },
      };
    } else if (sortBy === 'faces') {
      orderBy = {
        aiData: {
          faceCount: 'desc',
        },
      };
    }

    const photos = await prisma.photo.findMany({
      where,
      include: {
        aiData: true,
        selections: {
          include: {
            session: {
              select: {
                clientName: true,
              },
            },
          },
        },
        comments: {
          include: {
            session: {
              select: {
                clientName: true,
              },
            },
          },
        },
      },
      orderBy,
    });

    res.json(photos);
  } catch (error) {
    throw error;
  }
};

export const searchPhotos = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;

    if (!q) {
      throw new AppError('Search query is required', 400);
    }

    const photos = await prisma.photo.findMany({
      where: {
        fileName: {
          contains: q as string,
          mode: 'insensitive',
        },
      },
      include: {
        aiData: true,
        selections: true,
        comments: true,
      },
    });

    res.json(photos);
  } catch (error) {
    throw error;
  }
};

export const getSessions = async (req: Request, res: Response) => {
  try {
    const sessions = await prisma.clientSession.findMany({
      include: {
        _count: {
          select: {
            photos: true,
            selections: true,
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(sessions);
  } catch (error) {
    throw error;
  }
};

export const getSessionDetails = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = await prisma.clientSession.findUnique({
      where: { id: sessionId },
      include: {
        photos: {
          include: {
            aiData: true,
            selections: true,
            comments: true,
          },
        },
        selections: true,
        comments: true,
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    res.json(session);
  } catch (error) {
    throw error;
  }
};

export const exportSelections = async (req: Request, res: Response) => {
  try {
    const selections = await prisma.selection.findMany({
      include: {
        photo: {
          include: {
            aiData: true,
          },
        },
        session: true,
      },
    });

    const csvPath = path.join('/tmp', `selections_${Date.now()}.csv`);
    const csvWriter = createObjectCsvWriter({
      path: csvPath,
      header: [
        { id: 'clientName', title: 'Client Name' },
        { id: 'photoName', title: 'Photo Name' },
        { id: 'qualityScore', title: 'Quality Score' },
        { id: 'sceneType', title: 'Scene Type' },
        { id: 'faceCount', title: 'Face Count' },
        { id: 'selectedAt', title: 'Selected At' },
      ],
    });

    const records = selections.map(s => ({
      clientName: s.session.clientName,
      photoName: s.photo.fileName,
      qualityScore: s.photo.aiData?.qualityScore || 'N/A',
      sceneType: s.photo.aiData?.sceneType || 'N/A',
      faceCount: s.photo.aiData?.faceCount || 0,
      selectedAt: s.createdAt.toISOString(),
    }));

    await csvWriter.writeRecords(records);

    res.download(csvPath, 'selections.csv', (err) => {
      if (err) {
        console.error('Download error:', err);
      }
      fs.unlinkSync(csvPath);
    });
  } catch (error) {
    throw error;
  }
};

export const exportComments = async (req: Request, res: Response) => {
  try {
    const comments = await prisma.comment.findMany({
      include: {
        photo: true,
        session: true,
      },
    });

    const csvPath = path.join('/tmp', `comments_${Date.now()}.csv`);
    const csvWriter = createObjectCsvWriter({
      path: csvPath,
      header: [
        { id: 'clientName', title: 'Client Name' },
        { id: 'photoName', title: 'Photo Name' },
        { id: 'comment', title: 'Comment' },
        { id: 'createdAt', title: 'Created At' },
      ],
    });

    const records = comments.map(c => ({
      clientName: c.session.clientName,
      photoName: c.photo.fileName,
      comment: c.commentText,
      createdAt: c.createdAt.toISOString(),
    }));

    await csvWriter.writeRecords(records);

    res.download(csvPath, 'comments.csv', (err) => {
      if (err) {
        console.error('Download error:', err);
      }
      fs.unlinkSync(csvPath);
    });
  } catch (error) {
    throw error;
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const [
      totalSessions,
      totalPhotos,
      totalSelections,
      totalComments,
      avgQuality,
      sceneDistribution,
    ] = await Promise.all([
      prisma.clientSession.count(),
      prisma.photo.count(),
      prisma.selection.count(),
      prisma.comment.count(),
      prisma.photoAI.aggregate({
        _avg: {
          qualityScore: true,
        },
      }),
      prisma.photoAI.groupBy({
        by: ['sceneType'],
        _count: true,
      }),
    ]);

    res.json({
      totalSessions,
      totalPhotos,
      totalSelections,
      totalComments,
      averageQualityScore: avgQuality._avg.qualityScore,
      sceneDistribution: sceneDistribution.map(s => ({
        scene: s.sceneType,
        count: s._count,
      })),
    });
  } catch (error) {
    throw error;
  }
};
