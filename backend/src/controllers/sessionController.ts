import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { GoogleDriveService } from '../services/googleDrive';
import { AppError } from '../middleware/errorHandler';
import { config } from '../config';

const prisma = new PrismaClient();
const driveService = new GoogleDriveService();

export const createSession = async (req: Request, res: Response) => {
  try {
    const { clientName, clientEmail, driveFolder } = req.body;

    if (!clientName || !driveFolder) {
      throw new AppError('Client name and drive folder are required', 400);
    }

    const photos = await driveService.listPhotosFromFolder(driveFolder);

    if (photos.length === 0) {
      throw new AppError('No photos found in the folder', 400);
    }

    const token = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + config.sessionExpiryDays);

    const session = await prisma.clientSession.create({
      data: {
        token,
        clientName,
        clientEmail,
        driveFolder,
        expiresAt,
        photos: {
          create: photos.map(photo => ({
            driveFileId: photo.id,
            fileName: photo.name,
            driveUrl: photo.webViewLink,
            thumbnailUrl: photo.thumbnailLink,
          })),
        },
      },
      include: {
        photos: true,
      },
    });

    res.status(201).json({
      sessionId: session.id,
      token: session.token,
      expiresAt: session.expiresAt,
      photoCount: photos.length,
    });
  } catch (error) {
    throw error;
  }
};

export const getSession = async (req: Request, res: Response) => {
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
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    if (new Date() > session.expiresAt) {
      throw new AppError('Session has expired', 410);
    }

    res.json(session);
  } catch (error) {
    throw error;
  }
};

export const getSessionByToken = async (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    const session = await prisma.clientSession.findUnique({
      where: { token },
      include: {
        photos: {
          include: {
            aiData: true,
            selections: true,
            comments: true,
          },
        },
      },
    });

    if (!session) {
      throw new AppError('Session not found', 404);
    }

    if (new Date() > session.expiresAt) {
      throw new AppError('Session has expired', 410);
    }

    res.json(session);
  } catch (error) {
    throw error;
  }
};
