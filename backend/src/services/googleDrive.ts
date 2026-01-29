import { google } from 'googleapis';
import { config } from '../config';
import { GoogleDriveFile } from '../types';

export class GoogleDriveService {
  private drive;

  constructor() {
    const auth = new google.auth.OAuth2(
      config.google.clientId,
      config.google.clientSecret
    );
    
    this.drive = google.drive({ version: 'v3', auth });
  }

  extractFolderId(url: string): string | null {
    const patterns = [
      /\/folders\/([a-zA-Z0-9_-]+)/,
      /id=([a-zA-Z0-9_-]+)/,
      /^([a-zA-Z0-9_-]+)$/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) {
        return match[1];
      }
    }

    return null;
  }

  async listPhotosFromFolder(folderUrl: string): Promise<GoogleDriveFile[]> {
    const folderId = this.extractFolderId(folderUrl);
    
    if (!folderId) {
      throw new Error('Invalid Google Drive folder URL');
    }

    try {
      const response = await this.drive.files.list({
        q: `'${folderId}' in parents and (mimeType contains 'image/')`,
        fields: 'files(id, name, webViewLink, webContentLink, thumbnailLink, mimeType)',
        pageSize: 1000,
      });

      return response.data.files as GoogleDriveFile[];
    } catch (error: any) {
      if (error.code === 404) {
        throw new Error('Folder not found or not accessible');
      }
      throw new Error(`Failed to fetch photos from Google Drive: ${error.message}`);
    }
  }

  async getFileUrl(fileId: string): Promise<string> {
    try {
      const response = await this.drive.files.get({
        fileId,
        fields: 'webContentLink',
      });

      return response.data.webContentLink || '';
    } catch (error) {
      throw new Error('Failed to get file URL');
    }
  }

  async downloadFile(fileId: string): Promise<Buffer> {
    try {
      const response = await this.drive.files.get(
        {
          fileId,
          alt: 'media',
        },
        { responseType: 'arraybuffer' }
      );

      return Buffer.from(response.data as ArrayBuffer);
    } catch (error) {
      throw new Error('Failed to download file');
    }
  }
}
