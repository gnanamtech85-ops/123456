import archiver from 'archiver';
import { Response } from 'express';
import { store } from '../models/store';

const safeName = (name: string) => name.replace(/\s+/g, '_');

export const streamPhotoZip = (res: Response, photos: { fileName: string; driveUrl: string }[], fileLabel: string) => {
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename=${safeName(fileLabel)}.zip`);
  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.pipe(res);
  photos.forEach((photo) => {
    archive.append(`Photo placeholder for ${photo.fileName}\nSource: ${photo.driveUrl}`, {
      name: `photos/${safeName(photo.fileName)}.txt`,
    });
  });
  archive.finalize();
};

export const streamPhotoZipWithComments = (
  res: Response,
  sessionId: string,
  photos: { fileName: string; driveUrl: string }[],
  fileLabel: string,
) => {
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename=${safeName(fileLabel)}.zip`);
  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.pipe(res);
  photos.forEach((photo) => {
    archive.append(`Photo placeholder for ${photo.fileName}\nSource: ${photo.driveUrl}`, {
      name: `photos/${safeName(photo.fileName)}.txt`,
    });
  });
  const comments = store.listCommentsBySession(sessionId)
    .map((comment) => `${comment.photoId}: ${comment.commentText} (${comment.createdAt})`)
    .join('\n');
  archive.append(comments || 'No comments yet.', { name: 'comments.txt' });
  const metadata = JSON.stringify(
    photos.map((photo) => ({
      fileName: photo.fileName,
      driveUrl: photo.driveUrl,
    })),
    null,
    2,
  );
  archive.append(metadata, { name: 'metadata.json' });
  archive.finalize();
};
