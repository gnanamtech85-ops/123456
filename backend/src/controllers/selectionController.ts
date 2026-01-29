import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

export const createSelection = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { photoId } = req.body;

    if (!photoId) {
      throw new AppError('Photo ID is required', 400);
    }

    const selection = await prisma.selection.create({
      data: {
        sessionId,
        photoId,
      },
    });

    res.status(201).json(selection);
  } catch (error: any) {
    if (error.code === 'P2002') {
      throw new AppError('Photo already selected', 400);
    }
    throw error;
  }
};

export const deleteSelection = async (req: Request, res: Response) => {
  try {
    const { sessionId, photoId } = req.params;

    await prisma.selection.deleteMany({
      where: {
        sessionId,
        photoId,
      },
    });

    res.status(204).send();
  } catch (error) {
    throw error;
  }
};

export const getSelections = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const selections = await prisma.selection.findMany({
      where: { sessionId },
      include: {
        photo: {
          include: {
            aiData: true,
          },
        },
      },
    });

    res.json(selections);
  } catch (error) {
    throw error;
  }
};

export const createComment = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { photoId, commentText } = req.body;

    if (!photoId || !commentText) {
      throw new AppError('Photo ID and comment text are required', 400);
    }

    const comment = await prisma.comment.create({
      data: {
        sessionId,
        photoId,
        commentText,
      },
    });

    res.status(201).json(comment);
  } catch (error) {
    throw error;
  }
};

export const getComments = async (req: Request, res: Response) => {
  try {
    const { sessionId, photoId } = req.params;

    const comments = await prisma.comment.findMany({
      where: {
        sessionId,
        photoId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(comments);
  } catch (error) {
    throw error;
  }
};

export const deleteComment = async (req: Request, res: Response) => {
  try {
    const { commentId } = req.params;

    await prisma.comment.delete({
      where: { id: commentId },
    });

    res.status(204).send();
  } catch (error) {
    throw error;
  }
};
