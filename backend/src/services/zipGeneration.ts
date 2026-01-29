import archiver from 'archiver';
import { Response } from 'express';
import { GoogleDriveService } from './googleDrive';

export class ZipGenerationService {
  private driveService: GoogleDriveService;

  constructor() {
    this.driveService = new GoogleDriveService();
  }

  async generateZip(
    res: Response,
    fileIds: string[],
    fileName: string,
    metadata?: { comments?: any[]; selections?: any[] }
  ): Promise<void> {
    const archive = archiver('zip', {
      zlib: { level: 9 },
    });

    res.attachment(fileName);
    archive.pipe(res);

    for (let i = 0; i < fileIds.length; i++) {
      const fileId = fileIds[i];
      try {
        const fileBuffer = await this.driveService.downloadFile(fileId);
        archive.append(fileBuffer, { name: `photo_${i + 1}.jpg` });
      } catch (error) {
        console.error(`Failed to download file ${fileId}:`, error);
      }
    }

    if (metadata) {
      if (metadata.comments && metadata.comments.length > 0) {
        const commentsText = metadata.comments
          .map(c => `Photo: ${c.photoId}\nComment: ${c.commentText}\nDate: ${c.createdAt}\n---\n`)
          .join('\n');
        archive.append(commentsText, { name: 'comments.txt' });
      }

      const metadataJson = JSON.stringify(metadata, null, 2);
      archive.append(metadataJson, { name: 'metadata.json' });
    }

    await archive.finalize();
  }

  async streamZip(
    res: Response,
    files: Array<{ buffer: Buffer; name: string }>,
    zipName: string
  ): Promise<void> {
    const archive = archiver('zip', {
      zlib: { level: 9 },
    });

    res.attachment(zipName);
    archive.pipe(res);

    for (const file of files) {
      archive.append(file.buffer, { name: file.name });
    }

    await archive.finalize();
  }
}
